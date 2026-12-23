/**
 * Allinea le note al modello "git":
 *  - il contenuto (title, delta, variant) vive nelle NoteVersion; la nota ne
 *    tiene solo una copia denormalizzata (quella della versione a cui punta);
 *  - ogni NoteVersion ha original_author_id (autore della versione radice);
 *  - la nota ha anche version_author_id, original_author_id e updated_on,
 *    copiati dalla versione HEAD (indice su updated_on per l'elenco);
 *  - ogni nota clonata ha cloned_from_note_id (genealogia ricostruita);
 *  - il campo contributors viene rimosso.
 *
 * Fino ad ora updateNote sovrascriveva il contenuto della nota senza creare
 * versioni, e cloneNote faceva puntare il clone alla versione della sorgente.
 * Per ogni nota il cui contenuto non coincide con la versione puntata viene
 * quindi creata una nuova versione.
 *
 * Genealogia: i cloni condividono note_version_id con la nota da cui derivano.
 * Dentro ogni "famiglia" la sorgente di un clone viene scelta tra le note create
 * prima di lui usando, in ordine: unicità, compatibilità dei contributors
 * (copiati al momento del clone), titolo "(copia)", nota contenitore clonata
 * nella stessa operazione; nei casi rimasti ambigui si sceglie la più vecchia
 * (nei casi risolti la sorgente è quasi sempre la radice della famiglia).
 *
 * Con MIGRATION_DRY_RUN=1 calcola e stampa le statistiche senza scrivere nulla.
 * Il down() ripristina lo stato precedente usando una collezione di backup.
 */
const { ObjectId } = require('mongodb')

const BACKUP = 'migration_backup_20261128_git_versions'
const DRY_RUN = !!process.env.MIGRATION_DRY_RUN

const t = d => (d ? new Date(d).getTime() : 0)
const ids = x => String(x)
const contentKey = x => JSON.stringify([x.title || '', x.delta || null, x.variant || 'default'])
const refsOf = n => ((n.delta && n.delta.ops) || [])
  .filter(o => o.insert && typeof o.insert === 'object' && o.insert['note-ref'])
  .map(o => String(o.insert['note-ref'].note_id))

// I contributors di X (copiati dalla sorgente al momento del clone) sono compatibili con P?
function contributorsCompatible(X, P) {
  const xc = X.contributors || []
  const pc = P.contributors || []
  const tx = t(X.created_on)
  const copied = xc.filter(e => t(e.first_contribution) < tx)
  for (const e of copied) {
    const p = pc.find(p => ids(p.user_id) === ids(e.user_id))
    if (!p) return false
    if (t(p.first_contribution) !== t(e.first_contribution)) return false
    if (t(e.last_contribution) < tx) {
      if (p.contribution_count < e.contribution_count) return false
      if (t(p.last_contribution) < t(e.last_contribution)) return false
      if (t(p.last_contribution) < tx &&
        (p.contribution_count !== e.contribution_count || t(p.last_contribution) !== t(e.last_contribution))) return false
    }
  }
  for (const p of pc) {
    if (t(p.first_contribution) < tx && !copied.find(e => ids(e.user_id) === ids(p.user_id))) return false
  }
  return true
}

function lastContribution(n) {
  const c = (n.contributors || []).slice().sort((a, b) => t(b.last_contribution) - t(a.last_contribution))[0]
  return c
    ? { user_id: c.user_id, at: c.last_contribution }
    : { user_id: n.author_id, at: n.created_on }
}

async function plan(db) {
  const live = await db.collection('notes').find({}).toArray()
  const dead = await db.collection('deleted_notes').find({}).toArray()
  const versions = await db.collection('note_versions').find({}).toArray()

  const versionById = new Map(versions.map(v => [ids(v._id), v]))
  const all = live.map(n => ({ n, deleted: false }))
    .concat(dead.map(n => ({ n, deleted: true })))
    .filter(x => x.n.note_version_id && versionById.has(ids(x.n.note_version_id)))
  const noteById = new Map(all.map(x => [ids(x.n._id), x.n]))

  // autore della versione radice (risalendo parent_version_id)
  const rootAuthorCache = new Map()
  function rootAuthor(v) {
    const key = ids(v._id)
    if (rootAuthorCache.has(key)) return rootAuthorCache.get(key)
    let cur = v
    const seen = new Set()
    while (cur.parent_version_id && versionById.has(ids(cur.parent_version_id)) && !seen.has(ids(cur._id))) {
      seen.add(ids(cur._id))
      cur = versionById.get(ids(cur.parent_version_id))
    }
    rootAuthorCache.set(key, cur.author_id)
    return cur.author_id
  }

  // famiglie: note che condividono la stessa versione
  const families = new Map()
  for (const x of all) {
    const k = ids(x.n.note_version_id)
    if (!families.has(k)) families.set(k, [])
    families.get(k).push(x.n)
  }
  for (const g of families.values()) g.sort((a, b) => t(a.created_on) - t(b.created_on))

  // --- genealogia ---
  const containers = new Map()
  for (const { n } of all) for (const r of refsOf(n)) {
    if (!containers.has(r)) containers.set(r, [])
    containers.get(r).push(n)
  }
  const parentOf = new Map()
  const method = {}
  const count = m => { method[m] = (method[m] || 0) + 1 }
  const pending = []

  for (const g of families.values()) {
    for (const X of g.slice(1)) {
      const earlier = g.filter(P => P !== X && t(P.created_on) < t(X.created_on))
      if (earlier.length === 0) { count('nessun_candidato'); continue }
      const decide = (P, m) => {
        parentOf.set(ids(X._id), ids(P._id))
        count(m)
      }
      if (earlier.length === 1) { decide(earlier[0], 'unico'); continue }
      let c = earlier.filter(P => contributorsCompatible(X, P))
      if (c.length === 0) c = earlier
      if (c.length === 1) { decide(c[0], 'contributors'); continue }
      const tc = c.filter(P => X.title === P.title + ' (copia)')
      if (tc.length === 1) { decide(tc[0], 'titolo'); continue }
      if (tc.length > 1) c = tc
      pending.push({ X, c })
    }
  }
  // nota contenitore clonata nella stessa operazione, fino a punto fisso
  let changed = true
  while (changed) {
    changed = false
    for (const p of pending) {
      if (p.done) continue
      const xid = ids(p.X._id)
      const conts = (containers.get(xid) || []).filter(C => Math.abs(t(C.created_on) - t(p.X.created_on)) < 5000)
      for (const C of conts) {
        const pc = parentOf.get(ids(C._id))
        if (!pc || !noteById.has(pc)) continue
        const pr = new Set(refsOf(noteById.get(pc)))
        const m = p.c.filter(P => pr.has(ids(P._id)))
        if (m.length === 1) {
          parentOf.set(xid, ids(m[0]._id)); count('contenitore'); p.done = true; changed = true
          break
        }
      }
    }
  }
  for (const p of pending) {
    if (p.done) continue
    // i candidati sono in ordine di creazione: il primo è il più vecchio
    parentOf.set(ids(p.X._id), ids(p.c[0]._id))
    count('piu_vecchio')
  }

  // --- versioni ---
  const newVersions = new Map()     // id -> doc
  const familyByContent = new Map() // familyKey|contentKey -> version doc
  const base = new Map()            // noteId -> version doc
  const head = new Map()            // noteId -> version doc
  const verTime = v => t(v.created_on)

  for (const [fk, g] of families) {
    const V0 = versionById.get(fk)
    const original_author_id = rootAuthor(V0)
    familyByContent.set(fk + '|' + contentKey(V0), V0)
    for (const n of g) {
      const pid = parentOf.get(ids(n._id))
      let b = V0
      if (pid && head.has(pid)) {
        const ph = head.get(pid)
        b = verTime(ph) <= t(n.created_on) ? ph : base.get(pid)
      }
      base.set(ids(n._id), b)
      const key = contentKey(n)
      let h = familyByContent.get(fk + '|' + key)
      if (!h) {
        const lc = lastContribution(n)
        h = {
          _id: new ObjectId(),
          title: n.title || '',
          delta: n.delta,
          variant: n.variant || 'default',
          author_id: lc.user_id,
          original_author_id,
          parent_version_id: b._id,
          created_on: lc.at,
          message: 'migrazione: contenuto della nota non versionato',
        }
        newVersions.set(ids(h._id), h)
        familyByContent.set(fk + '|' + key, h)
      }
      head.set(ids(n._id), h)
    }
  }

  // inserisce solo le versioni raggiungibili dalle note vive
  const needed = new Set()
  for (const n of live) {
    let v = head.get(ids(n._id))
    while (v && newVersions.has(ids(v._id)) && !needed.has(ids(v._id))) {
      needed.add(ids(v._id))
      v = newVersions.get(ids(v.parent_version_id)) || null
    }
  }
  const toInsert = [...newVersions.values()].filter(v => needed.has(ids(v._id)))

  const orphans = live.filter(n => !head.has(ids(n._id)))
  if (orphans.length) throw new Error(`note senza versione: ${orphans.map(n => n._id).join(', ')}`)
  const noteUpdates = live.map(n => {
    const h = head.get(ids(n._id))
    return {
      _id: n._id,
      old: { note_version_id: n.note_version_id, contributors: n.contributors, updated_on: n.updated_on },
      set: {
        // copia denormalizzata della versione HEAD (vedi headFields in src/lib/models.ts)
        note_version_id: h._id,
        version_author_id: h.author_id,
        original_author_id: h.original_author_id ?? rootAuthor(h),
        updated_on: h.created_on,
        cloned_from_note_id: parentOf.has(ids(n._id)) ? new ObjectId(parentOf.get(ids(n._id))) : null,
      },
    }
  })
  const versionUpdates = versions.map(v => ({ _id: v._id, original_author_id: rootAuthor(v) }))

  const stats = {
    note_vive: live.length,
    note_cancellate: dead.length,
    versioni_esistenti: versions.length,
    famiglie_con_cloni: [...families.values()].filter(g => g.length > 1).length,
    genealogia: method,
    versioni_da_creare: toInsert.length,
    note_che_cambiano_versione: noteUpdates.filter(u => ids(u.set.note_version_id) !== ids(u.old.note_version_id)).length,
    note_con_cloned_from: noteUpdates.filter(u => u.set.cloned_from_note_id).length,
  }
  return { stats, toInsert, noteUpdates, versionUpdates }
}

module.exports = {
  async up(db) {
    const { stats, toInsert, noteUpdates, versionUpdates } = await plan(db)
    console.log('git-versions-and-genealogy:', JSON.stringify(stats, null, 2))
    if (DRY_RUN) throw new Error('MIGRATION_DRY_RUN: nessuna modifica scritta')

    await db.collection(BACKUP).insertOne({
      _id: 'state',
      created_on: new Date(),
      inserted_version_ids: toInsert.map(v => v._id),
      notes: noteUpdates.map(u => ({ _id: u._id, ...u.old })),
    })

    if (toInsert.length) await db.collection('note_versions').insertMany(toInsert)
    // bulkWrite rifiuta un elenco vuoto (database senza note)
    if (versionUpdates.length) await db.collection('note_versions').bulkWrite(versionUpdates.map(u => ({
      updateOne: { filter: { _id: u._id }, update: { $set: { original_author_id: u.original_author_id } } },
    })))
    if (noteUpdates.length) await db.collection('notes').bulkWrite(noteUpdates.map(u => ({
      updateOne: { filter: { _id: u._id }, update: { $set: u.set, $unset: { contributors: '' } } },
    })))
    await db.collection('notes').createIndex({ updated_on: -1 })
    console.log('git-versions-and-genealogy: fatto')
  },

  async down(db) {
    const backup = await db.collection(BACKUP).findOne({ _id: 'state' })
    if (!backup) throw new Error(`backup ${BACKUP} non trovato`)
    if (backup.notes.length) await db.collection('notes').bulkWrite(backup.notes.map(n => ({
      updateOne: {
        filter: { _id: n._id },
        update: {
          $set: {
            note_version_id: n.note_version_id,
            ...(n.contributors ? { contributors: n.contributors } : {}),
            ...(n.updated_on ? { updated_on: n.updated_on } : {}), // alcune note legacy lo avevano già
          },
          $unset: {
            version_author_id: '', original_author_id: '', cloned_from_note_id: '',
            ...(n.updated_on ? {} : { updated_on: '' }),
          },
        },
      },
    })))
    await db.collection('notes').dropIndex('updated_on_-1').catch(() => {})
    await db.collection('note_versions').deleteMany({ _id: { $in: backup.inserted_version_ids } })
    await db.collection('note_versions').updateMany({}, { $unset: { original_author_id: '' } })
    await db.collection(BACKUP).drop()
  },
}
