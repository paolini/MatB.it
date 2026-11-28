import { gql, useQuery } from '@apollo/client'

import { NoteVersion } from '@/app/graphql/generated'
import { Loading, Error } from '@/components/utils'
import { myTimestamp } from '@/lib/utils'

const NoteHistoryQuery = gql`
  query NoteHistory($_id: ObjectId!) {
    noteHistory(_id: $_id) {
      _id
      title
      created_on
      author { _id name }
      message
    }
  }
`

const MESSAGES: Record<string, string> = {
  clone: 'clonazione',
}

/** Storia della nota: versione corrente e antenati, dalla più recente. */
export default function NoteVersionTree({ note_id }: { note_id: string }) {
  const { loading, error, data } = useQuery<{ noteHistory: NoteVersion[] }>(
    NoteHistoryQuery, { variables: { _id: note_id } })

  if (loading) return <Loading />
  if (error) return <Error error={error} />
  const versions = data?.noteHistory ?? []

  return (
    <div className="note-version-tree">
      <h3 className="text-lg font-semibold">Storia della nota</h3>
      <ol className="mt-2 border-l-2 border-gray-300 pl-4 space-y-2">
        {versions.map((v, i) => (
          <li key={v._id.toString()}>
            <div>
              <span className="text-gray-500">{myTimestamp(new Date(v.created_on))}</span>
              {' '}<b>{v.author?.name ?? '?'}</b>
              {i === 0 && <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-700">attuale</span>}
            </div>
            <div className="text-sm">
              {v.title || <i>senza titolo</i>}
              {v.message && <span className="text-gray-500"> — {MESSAGES[v.message] ?? v.message}</span>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
