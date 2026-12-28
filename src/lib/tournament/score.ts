import type { MatchResult } from './types'

export const SCORE_PATTERN = /^(0|[1-9]\d?)-(0|[1-9]\d?)$/

/** Parses a score such as `2-1` to the goals of both teams. */
export function parseScore(score: string): [number, number] | null {
  const match = score.trim().match(SCORE_PATTERN)
  return match ? [Number(match[1]), Number(match[2])] : null
}

/** Returns why the score of a match can't be saved, or an empty string when it can. */
export function scoreError({ score, team1, team2 }: MatchResult): string {
  if (!score.trim()) return ''
  if (!parseScore(score)) return 'Ongeldige score, gebruik bijvoorbeeld 2-1'
  if (!team1 || !team2) return 'Kies eerst beide ploegen'
  if (team1 === team2) return 'Een ploeg kan niet tegen zichzelf spelen'
  return ''
}

export function isDraw(score: string): boolean {
  const goals = parseScore(score)
  return goals !== null && goals[0] === goals[1]
}

/** The winning team, or an empty string when the match is undecided. */
export function winnerOf(match?: MatchResult): string {
  const goals = match && parseScore(match.score)
  if (!goals || goals[0] === goals[1]) return ''
  return goals[0] > goals[1] ? match.team1 : match.team2
}

/** The losing team, or an empty string when the match is undecided. */
export function loserOf(match?: MatchResult): string {
  const winner = winnerOf(match)
  if (!match || !winner) return ''
  return winner === match.team1 ? match.team2 : match.team1
}
