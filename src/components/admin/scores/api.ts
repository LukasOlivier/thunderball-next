import type { Match } from '../../../lib/tournament/types'
import type { MatchValues, OptionCollection } from './types'

type Id = number | string
type MatchInput = Partial<MatchValues & Pick<Match, 'pool' | 'slot'>>

async function request(method: 'POST' | 'PATCH' | 'DELETE', path: string, body?: object) {
  const response = await fetch(`/api/${path}`, {
    method,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  if (!response.ok) {
    const result = await response.json().catch(() => null)
    throw new Error(result?.errors?.[0]?.message ?? '')
  }
  return response.json()
}

/** Payload expects relationships as numeric ids, or null when empty. */
const toTeamId = (id: string) => (id ? Number(id) : null)

const toMatchData = ({ team1, team2, ...rest }: MatchInput) => ({
  ...rest,
  ...(team1 !== undefined && { team1: toTeamId(team1) }),
  ...(team2 !== undefined && { team2: toTeamId(team2) }),
})

export async function createMatch(match: MatchInput): Promise<Id> {
  const { doc } = await request('POST', 'matches', toMatchData(match))
  return doc.id
}

export const updateMatch = (id: Id, changes: MatchInput) => request('PATCH', `matches/${id}`, toMatchData(changes))

export const deleteMatch = (id: Id) => request('DELETE', `matches/${id}`)

export async function createOption(collection: OptionCollection, name: string): Promise<string> {
  const { doc } = await request('POST', collection, { name })
  return String(doc.id)
}

export const renameOption = (collection: OptionCollection, id: string, name: string) =>
  request('PATCH', `${collection}/${id}`, { name })

export const deleteOption = (collection: OptionCollection, id: string) => request('DELETE', `${collection}/${id}`)
