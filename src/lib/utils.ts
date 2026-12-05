export function assert(condition: unknown, msg?: string): asserts condition {
    if (!condition) throw new Error(msg || "Assertion failed");
}

export function myTimestamp(date: Date | undefined | null): string {
    if (date === undefined) return '???'
    if (date === null) return '---'
    date = new Date(date)
    if (isNaN(date.getTime())) return '???'
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    const hour = date.getHours()
    const minute = date.getMinutes()
    return `${day}.${month}.${year}, ${hour}:${minute < 10 ? '0' : ''}${minute}`
}

export function formatDuration(durationMs: number): string {
    if (durationMs < 0) return '0:00:00'
    
    const seconds = Math.floor(durationMs / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    
    const remainingSeconds = seconds % 60
    const remainingMinutes = minutes % 60
    
    return `${hours}:${remainingMinutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}
type NamedUser = { _id?: unknown, name?: string | null } | null | undefined

/**
 * "by X" oppure "by X, modified by Y": X è l'autore originale (versione radice),
 * Y chi ha scritto il contenuto attuale (versione corrente), se diverso.
 */
export function noteByline(note: { author?: NamedUser, original_author?: NamedUser, version_author?: NamedUser }): string {
    const original = note.original_author ?? note.author
    const modifier = note.version_author
    let s = `by ${original?.name ?? '?'}`
    if (modifier && original && String(modifier._id) !== String(original._id)) s += `, modified by ${modifier.name}`
    return s
}

// Il nome di una classe non è univoco: va sempre mostrato insieme all'anno accademico.
export function classLabel(cls: { name?: string | null, academic_year?: string | null } | null | undefined): string {
    if (!cls) return ''
    const name = cls.name || 'classe senza nome'
    return cls.academic_year ? `${name} (${cls.academic_year})` : name
}
