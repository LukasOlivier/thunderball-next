/** A match as edited in the score sheet. Empty strings mean "not filled in"; teams are ids. */
export type Match = {
  /** Stable client-side identifier, also available before the match is saved. */
  key: string
  id?: number | string
  time: string
  pool: string
  field: string
  score: string
  team1: string
  team2: string
  /** Position within a knockout round. */
  slot?: number
}

export type MatchResult = Pick<Match, 'team1' | 'team2' | 'score'>
