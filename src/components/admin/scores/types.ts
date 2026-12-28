import type { Match } from '../../../lib/tournament/types'

/** A configurable team, poule or field. Without an id it is only used by a match, not configured. */
export type Option = { id?: string; name: string }

export type OptionCollection = 'teams' | 'poules' | 'playFields'

export type OptionLists = Record<OptionCollection, Option[]>

export type StoredMatch = Omit<Match, 'key'>

/** The parts of a match that can be edited in the score sheet. */
export type MatchValues = Pick<Match, 'time' | 'team1' | 'score' | 'team2' | 'field'>

export const columns: { key: keyof MatchValues; label: string }[] = [
  { key: 'time', label: 'Tijd' },
  { key: 'team1', label: 'Team 1' },
  { key: 'score', label: 'Score' },
  { key: 'team2', label: 'Team 2' },
  { key: 'field', label: 'Veld' },
]
