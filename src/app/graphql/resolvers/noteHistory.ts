import { ObjectId } from 'mongodb'

import { Context } from '../types'
import { getNoteVersionsCollection, getUsersCollection, NoteVersion } from '@/lib/models'
import note from './note'

/**
 * Storia di una nota: la versione corrente (HEAD) seguita dai suoi antenati
 * lungo parent_version_id, dalla più recente alla più vecchia, con l'autore
 * di ciascuna versione. I permessi sono quelli della nota.
 */
export default async function noteHistory(_parent: unknown, { _id }: { _id: ObjectId }, context: Context) {
    const n = await note(null, { _id }, context) // lancia un errore se non autorizzato
    if (!n) return []

    const versions = getNoteVersionsCollection(context.db)
    const history: NoteVersion[] = []
    const seen = new Set<string>()
    let current = await versions.findOne({ _id: n.note_version_id }) as NoteVersion | null
    while (current && !seen.has(current._id.toString())) {
        seen.add(current._id.toString())
        history.push(current)
        current = current.parent_version_id
            ? await versions.findOne({ _id: current.parent_version_id }) as NoteVersion | null
            : null
    }

    const authorIds = [...new Set(history.map(v => v.author_id?.toString()).filter(Boolean))]
    const users = await getUsersCollection(context.db)
        .find({ _id: { $in: authorIds.map(id => new ObjectId(id)) } })
        .toArray()
    const userById = new Map(users.map(u => [u._id.toString(), u]))

    return history.map(v => ({ ...v, author: userById.get(v.author_id?.toString()) ?? null }))
}
