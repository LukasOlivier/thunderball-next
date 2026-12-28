import { parseScore } from './score'
import type { MatchResult } from './types'

export type Standing = { team: string; points: number; difference: number; scored: number }

const pointsFor = (own: number, other: number) => (own > other ? 3 : own === other ? 1 : 0)

/** Ranks teams by points, then goal difference, then goals scored. */
export function standings(matches: MatchResult[]): Standing[] {
  const table = new Map<string, Standing>()
  for (const match of matches) {
    const goals = parseScore(match.score)
    ;[match.team1, match.team2].forEach((team, side) => {
      if (!team) return
      const row = table.get(team) ?? { team, points: 0, difference: 0, scored: 0 }
      if (goals) {
        const own = goals[side]
        const other = goals[1 - side]
        row.points += pointsFor(own, other)
        row.difference += own - other
        row.scored += own
      }
      table.set(team, row)
    })
  }
  return [...table.values()].sort((a, b) => b.points - a.points || b.difference - a.difference || b.scored - a.scored)
}
