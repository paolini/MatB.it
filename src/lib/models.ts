// Log collection: traccia azioni utenti (login, logout, query, ecc.)
export type MongoLog = {
    _id: ObjectId;
    user_id: ObjectId | null; // Utente che ha eseguito l’azione (null per guest)
    action: string;           // login, logout, query, ecc.
    timestamp: Date;
    ip?: string;              // IP dell’utente
    userAgent?: string;       // User agent/browser
    metadata?: Record<string, any>; // Info aggiuntive (query, errori, ecc.)
};
import { Db, ObjectId, OptionalId } from 'mongodb'
import { QuillDelta } from './myquill/document'

// Types for Note Reference in Quill Delta
export type NoteRef = {
    note_id: ObjectId           // Points to Note (HEAD)
}

// Extended Delta operation types
export type DeltaInsert = string | { "note-ref": NoteRef } | object

// Helper functions for note references
export function isNoteRef(insert: unknown): insert is { "note-ref": NoteRef } {
    return typeof insert === 'object' && insert !== null && 'note-ref' in insert
}

export function extractNoteRef(insert: unknown): NoteRef | null {
    return isNoteRef(insert) ? insert["note-ref"] : null
}

export const VARIANT_NAMES: Record<string, string> = {
    "": "",
    "test": "Test",
    "theorem": "Teorema",
    "lemma": "Lemma",
    "proof": "Dimostrazione",
    "remark": "Osservazione",
    "exercise": "Esercizio",
    "definition": "Definizione",
    "example": "Esempio",
    "question": "Domanda"
}

// Modello "git": la nota è un branch che punta a una NoteVersion (il commit).
// Il contenuto vive nelle versioni; i campi marcati "copia di HEAD" sono una
// copia denormalizzata della versione puntata da note_version_id, utile per
// ricerche e query senza leggere la versione. Vanno scritti solo tramite
// headFields / commitNoteVersion.
export type MongoNote = {
    _id: ObjectId
    title: string               // copia di HEAD.title
    hide_title: boolean         // Non mostrare il titolo quando si visualizza la nota
    delta: QuillDelta           // copia di HEAD.delta
    variant?: string            // copia di HEAD.variant
    author_id: ObjectId         // Chi controlla questo branch (può spostare il tip)
    note_version_id: ObjectId   // Punta alla versione corrente (HEAD)
    version_author_id: ObjectId   // copia di HEAD.author_id: chi ha scritto il contenuto attuale
    original_author_id: ObjectId  // copia di HEAD.original_author_id
    updated_on: Date              // copia di HEAD.created_on
    cloned_from_note_id?: ObjectId|null  // Nota da cui è stata clonata (null se creata da zero)
    private: boolean            // Solo l'autore può vederla
    class_id: ObjectId|null         // ✨ NUOVO: appartenenza alla classe
    created_on: Date
    description?: string        // Descrizione del branch
}

export type NoteVersion = {
    _id: ObjectId
    title: string
    delta: QuillDelta            // Contenuto in formato Quill Delta
    variant: string            // Tipo di contenuto opzionale (es: teorema, dimostrazione, esercizio, etc.)
    author_id: ObjectId         // Chi ha creato questa versione
    original_author_id: ObjectId // Autore della versione radice (ereditato dal parent)
    parent_version_id?: ObjectId          // Primo parent (catena principale)
    second_parent_version_id?: ObjectId   // Secondo parent (per merge)
    created_on: Date
    message?: string            // Messaggio di commit
}

export type NoteContent = Pick<NoteVersion, 'title' | 'delta' | 'variant'>

export function sameNoteContent(a: NoteContent, b: NoteContent): boolean {
    return (a.title || '') === (b.title || '')
        && (a.variant || 'default') === (b.variant || 'default')
        && JSON.stringify(a.delta ?? null) === JSON.stringify(b.delta ?? null)
}

export type NoteHeadFields = Pick<MongoNote,
    'note_version_id' | 'title' | 'delta' | 'variant' | 'version_author_id' | 'original_author_id' | 'updated_on'>

/** I campi da scrivere sulla nota per farla puntare alla versione data. */
export function headFields(version: NoteVersion): NoteHeadFields {
    return {
        note_version_id: version._id,
        title: version.title,
        delta: version.delta,
        variant: version.variant,
        version_author_id: version.author_id,
        original_author_id: version.original_author_id ?? version.author_id,
        updated_on: version.created_on,
    }
}

/**
 * Crea una nuova versione figlia di parent (o una radice se parent è null) e
 * restituisce i campi da scrivere sulla nota (vedi headFields).
 */
export async function commitNoteVersion(
    db: Db,
    parent: NoteVersion | null,
    content: NoteContent,
    author_id: ObjectId,
    now: Date = new Date(),
    message?: string,
): Promise<NoteHeadFields> {
    const version: NoteVersionInsert = {
        title: content.title,
        delta: content.delta,
        variant: content.variant,
        author_id,
        original_author_id: parent ? (parent.original_author_id ?? parent.author_id) : author_id,
        created_on: now,
        ...(parent ? { parent_version_id: parent._id } : {}),
        ...(message ? { message } : {}),
    }
    const result = await getNoteVersionsCollection(db).insertOne(version)
    return headFields({ ...version, _id: result.insertedId })
}

// Tipi per inserimenti (senza _id che viene generato da MongoDB)
export type MongoNoteInsert = Omit<MongoNote, '_id'>
export type NoteVersionInsert = Omit<NoteVersion, '_id'>

export type MongoUser = {
    _id: ObjectId
    name: string
    email: string
    emailVerified: boolean
    first_login: Date
    last_login: Date
    image: string
    pro: boolean
    createdAt: Date
}

// somministrazione di un test, compito, questionario...
// il testo del test è nella nota note_id
export type MongoTest = {
    _id: ObjectId
    note_id: ObjectId // il testo del compito (ultima versione)
    title: string // nome del test
    created_on: Date // quando è stato creato
    author_id: ObjectId // chi l'ha creato
    open_on: Date|null // quando è possibile aprirlo
    close_on: Date|null // entro quando è possibile compilarlo
    private: boolean // solo l'autore può vederlo
    class_id: ObjectId|null // classe di appartenenza
}

// risposte date da un utente al test
export type MongoSubmission = {
    _id: ObjectId
    test_id: ObjectId
    author_id: ObjectId // chi ha svolto il test (studente)
    started_on: Date // quando è iniziato
    completed_on: Date|null // quando (e se) è stato inviato
    answers: MongoAnswer[]
    score?: number // calcolato quando la submission è completata
}

export type MongoAnswer = {
    note_id: ObjectId // id della nota (HEAD) a cui si riferisce la risposta
    permutation: number[] | null
    answer: number | null // risposta depermutata 0-index
}

export type MongoClass = {
    _id: ObjectId
    name: string                    // "3A Scientifico", "Analisi I - 2024"
    description?: string            // Descrizione opzionale
    owner_id: ObjectId             // Proprietario principale
    teachers: ObjectId[]           // Array di user_id degli insegnanti
    students: ObjectId[]           // Array di user_id degli studenti
    created_on: Date
    academic_year?: string         // "2023/2024"
    active: boolean               // Per disattivare classi passate
}

export type MongoAccessToken = {
    _id: ObjectId
    resource_id: ObjectId         // ID della nota o test
    secret: string               // codice segreto (UUID)
    permission: 'read' | 'write' | 'student_enrollment' | 'teacher_enrollment' // livello di accesso
    created_on: Date             // quando è stato creato
}

// ✨ Tipi per la visibilità dei contenuti

export function getNotesCollection(db: Db) {
    return db.collection<OptionalId<MongoNote>>('notes')
}

export function getDeletedNotesCollection(db: Db) {
    return db.collection<OptionalId<MongoNote>>('deleted_notes')
}

export function getNoteVersionsCollection(db: Db) {
    return db.collection<OptionalId<NoteVersion>>('note_versions')
}

export function getUsersCollection(db: Db) {
    return db.collection<MongoUser>('users')
}

export function getTestsCollection(db: Db) {
    return db.collection<OptionalId<MongoTest>>('tests')
}

export function getDeletedTestsCollection(db: Db) {
    return db.collection<OptionalId<MongoTest>>('deleted_tests')
}

export function getSubmissionsCollection(db: Db) {
    return db.collection<OptionalId<MongoSubmission>>('submissions')
}

export function getDeletedSubmissionsCollection(db: Db) {
    return db.collection<OptionalId<MongoSubmission>>('deleted_submissions')
}

export function getAccessTokensCollection(db: Db) {
    return db.collection<OptionalId<MongoAccessToken>>('access_tokens')
}

export function getClassesCollection(db: Db) {
    return db.collection<OptionalId<MongoClass>>('classes')
}

export function getDeletedClassesCollection(db: Db) {
    return db.collection<OptionalId<MongoClass>>('deleted_classes')
}

// Collezione dei log
export function getLogsCollection(db: Db) {
    return db.collection<OptionalId<MongoLog>>('logs')
}

// Funzioni di utilità per i token di accesso
export async function verifyAccessToken(
    db: Db, 
    resourceId: ObjectId, 
    secret: string, 
    requiredPermission: 'read' | 'write'
): Promise<boolean> {
    const token = await getAccessTokensCollection(db).findOne({
        resource_id: resourceId,
        secret: secret
    })
    
    if (!token) return false
    
    // Se richiesta lettura, sia 'read' che 'write' vanno bene
    // Se richiesta scrittura, serve 'write'
    if (requiredPermission === 'read') {
        return token.permission === 'read' || token.permission === 'write'
    } else {
        return token.permission === 'write'
    }
}

export function generateSecret(): string {
    // Genera un UUID v4 semplice per ora
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0
        const v = c == 'x' ? r : (r & 0x3 | 0x8)
        return v.toString(16)
    })
}

// Funzioni per la gestione della visibilità dei contenuti

export async function getUserClassRole(
    db: Db,
    user_id: ObjectId,
    class_id: ObjectId
): Promise<'owner' | 'teacher' | 'student' | null> {
    const classDoc = await getClassesCollection(db).findOne({ _id: class_id })
    
    if (!classDoc) return null
    
    if (classDoc.owner_id.equals(user_id)) return 'owner'
    if (classDoc.teachers.some((t: ObjectId) => t.equals(user_id))) return 'teacher'
    if (classDoc.students.some((s: ObjectId) => s.equals(user_id))) return 'student'
    
    return null
}

export function canUserAccessContent(
    user: MongoUser | null,
    content: { class_id?: ObjectId, private: boolean, author_id: ObjectId },
    userClassRole?: 'owner' | 'teacher' | 'student' | null
): boolean {
  // Nuova logica: solo private e class_id
  if (!content.private) return true;
  if (content.class_id) {
    return userClassRole === 'owner' || userClassRole === 'teacher';
  }
  return user ? content.author_id.equals(user._id) : false;
}

export function validateContentCreation(
    class_id: ObjectId | null,
    isPrivate: boolean,
    user: MongoUser,
    userClasses: MongoClass[]
): { valid: boolean; error?: string; normalized?: any } {
    
    if (class_id) {
        const userClass = userClasses.find(c => 
            c._id.equals(class_id) && 
            (c.owner_id.equals(user._id) || c.teachers.includes(user._id))
        )
        if (!userClass) {
            return { valid: false, error: 'Non hai i permessi per questa classe' }
        }
    }
    
    return { valid: true, normalized: { class_id, private: isPrivate } }
}

// ✨ NUOVO: Pipeline per le aggregazioni delle classi
export const CLASS_PIPELINE = [
  {
    $lookup: {
      from: 'users',
      localField: 'owner_id',
      foreignField: '_id',
      as: 'owner'
    }
  }, {
    $unwind: '$owner'
  },
  {
    $lookup: {
      from: 'users',
      localField: 'teachers',
      foreignField: '_id',
      as: 'teachers'
    }
  },
  {
    $lookup: {
      from: 'users',
      localField: 'students', 
      foreignField: '_id',
      as: 'students'
    }
  }
]

export const TEST_PIPELINE = [
  // inserisce i dati dell'autore
  {
    $lookup: {
      from: 'users',
      localField: 'author_id',
      foreignField: '_id',
      as: 'author'
    }
  }, {
    $unwind: '$author'
  },
  {
    $lookup: {
        from: 'notes',
        localField: 'note_id',
        foreignField: '_id',
        as: 'note'
    }
  }, {
    $unwind: '$note'
  },
  // ✨ NUOVO: Aggiungi informazioni sulla classe
  {
    $lookup: {
      from: 'classes',
      localField: 'class_id',
      foreignField: '_id',
      as: 'class'
    }
  }, {
    $unwind: { path: '$class', preserveNullAndEmptyArrays: true }
  }
]

// Carica gli utenti a cui la nota fa riferimento: original_author (autore
// della versione radice) e version_author (chi ha scritto il contenuto attuale).
export const NOTE_AUTHORS_PIPELINE = [
  {
    $lookup: { from: 'users', localField: 'original_author_id', foreignField: '_id', as: 'original_author' }
  }, {
    $unwind: { path: '$original_author', preserveNullAndEmptyArrays: true }
  }, {
    $lookup: { from: 'users', localField: 'version_author_id', foreignField: '_id', as: 'version_author' }
  }, {
    $unwind: { path: '$version_author', preserveNullAndEmptyArrays: true }
  },
]

export const NOTE_PIPELINE = [
  {
    $lookup: {
      from: 'users',
      localField: 'author_id',
      foreignField: '_id',
      as: 'author'
    }
  }, {
    // da array a oggetto singolo, se l'autore non esiste, sarà null
    $unwind: { path: '$author', preserveNullAndEmptyArrays: true }
  },
  ...NOTE_AUTHORS_PIPELINE,
  // ✨ NUOVO: Aggiungi informazioni sulla classe
  {
    $lookup: {
      from: 'classes',
      localField: 'class_id',
      foreignField: '_id',
      as: 'class'
    }
  }, {
    $unwind: { path: '$class', preserveNullAndEmptyArrays: true }
  }
]

export const SUBMISSION_PIPELINE = [
  // inserisce i dati dell'autore
  {
    $lookup: {
      from: 'users',
      localField: 'author_id',
      foreignField: '_id',
      as: 'author'
    }
  }, {
    $unwind: { path: '$author', preserveNullAndEmptyArrays: true }
  },
  // inserisce i dati del test
  {
    $lookup: {
      from: 'tests',
      localField: 'test_id',
      foreignField: '_id',
      as: 'test',
      pipeline: [
        { $lookup: {
          from: 'users',
          localField: 'author_id',
          foreignField: '_id',
          as: 'author'
        }},
        { $unwind: { path: '$author', preserveNullAndEmptyArrays: true }},
        // aggiungi lookup e unwind per la classe
        { $lookup: {
          from: 'classes',
          localField: 'class_id',
          foreignField: '_id',
          as: 'class'
        }},
        { $unwind: { path: '$class', preserveNullAndEmptyArrays: true }},
        // normalizza teachers e students per lookup successivo
        { $addFields: {
          'class.teachers': {
            $map: {
              input: '$class.teachers',
              as: 'tid',
              in: { _id: '$$tid' }
            }
          },
          'class.students': {
            $map: {
              input: '$class.students',
              as: 'sid',
              in: { _id: '$$sid' }
            }
          }
        }}
      ]
    }
  }, {
    $unwind: { path: '$test', preserveNullAndEmptyArrays: true }
  },
]

// Funzione per inserire un log di azione utente
/**
 * Inserisce un log di azione utente nella collezione logs.
 * @param db - Connessione MongoDB
 * @param params - Parametri del log
 */
export async function logAction(db: Db, params: {
    user_id: ObjectId | null,
    action: string,
    ip?: string,
    userAgent?: string,
    metadata?: Record<string, any>
}) {
    const { user_id, action, ip, userAgent, metadata } = params;
    await getLogsCollection(db).insertOne({
        user_id,
        action,
        timestamp: new Date(),
        ip,
        userAgent,
        metadata
    });
}

