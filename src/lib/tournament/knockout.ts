import { loserOf, parseScore, winnerOf } from './score'
import { sectionOf } from './sections'
import { standings } from './standings'
import { timeToMinutes } from './time'
import type { Match } from './types'

type Ordered = Pick<Match, 'time' | 'field' | 'slot'>
type Order = (a: Ordered, b: Ordered) => number

export const byTime: Order = (a, b) =>
  timeToMinutes(a.time) - timeToMinutes(b.time) || a.field.localeCompare(b.field) || (a.slot ?? 0) - (b.slot ?? 0)

const byField: Order = (a, b) => a.field.localeCompare(b.field) || timeToMinutes(a.time) - timeToMinutes(b.time)

const bySlot =
  (fallback: Order): Order =>
  (a, b) =>
    a.slot && b.slot ? a.slot - b.slot : fallback(a, b)

/** Poule and final position of both teams in each quarter final. */
type Seed = { poule: number; position: number }
const quarterFinalSeeds: [Seed, Seed][] = [
  [
    { poule: 1, position: 1 },
    { poule: 2, position: 2 },
  ],
  [
    { poule: 2, position: 1 },
    { poule: 3, position: 2 },
  ],
  [
    { poule: 3, position: 1 },
    { poule: 4, position: 2 },
  ],
  [
    { poule: 4, position: 1 },
    { poule: 1, position: 2 },
  ],
]
const consolationSeeds: [Seed, Seed][] = [
  [
    { poule: 1, position: 3 },
    { poule: 2, position: 3 },
  ],
  [
    { poule: 2, position: 4 },
    { poule: 3, position: 4 },
  ],
  [
    { poule: 3, position: 3 },
    { poule: 4, position: 4 },
  ],
  [
    { poule: 4, position: 3 },
    { poule: 1, position: 4 },
  ],
]

/** Fills in every knockout team that is already decided, without mutating the given matches. */
export function fillKnockout(matches: Match[]): Match[] {
  const filled = matches.map((match) => ({ ...match }))

  const inSection = (name: string, order = byTime) =>
    filled.filter((match) => sectionOf(match.pool) === name).sort(bySlot(order))

  const setTeams = (match: Match | undefined, team1: string, team2: string) => {
    if (!match) return
    if (team1) match.team1 = team1
    if (team2) match.team2 = team2
  }

  const seededTeam = ({ poule, position }: Seed) => {
    const played = inSection(`Poule ${poule}`)
    if (!played.length || played.some((match) => !parseScore(match.score))) return ''
    return standings(played)[position - 1]?.team ?? ''
  }

  const fillSeeds = (name: string, seeds: [Seed, Seed][]) =>
    inSection(name).forEach((match, i) => {
      if (seeds[i]) setTeams(match, seededTeam(seeds[i][0]), seededTeam(seeds[i][1]))
    })

  /** Moves winners up a bracket and returns its semi finals. */
  const fillBracket = (quarterFinal: string, semiFinal: string, final: string) => {
    const quarterFinals = inSection(quarterFinal)
    const semiFinals = inSection(semiFinal, byField)
    semiFinals.forEach((match, i) =>
      setTeams(match, winnerOf(quarterFinals[i * 2]), winnerOf(quarterFinals[i * 2 + 1])),
    )
    setTeams(inSection(final)[0], winnerOf(semiFinals[0]), winnerOf(semiFinals[1]))
    return semiFinals
  }

  fillSeeds('Kwartfinale', quarterFinalSeeds)
  fillSeeds('Verliezers kwartfinale', consolationSeeds)

  const semiFinals = fillBracket('Kwartfinale', 'Halve finale', 'Finale')
  setTeams(inSection('Losers Finale')[0], loserOf(semiFinals[0]), loserOf(semiFinals[1]))
  fillBracket('Verliezers kwartfinale', 'Verliezers halve finale', 'Verliezers finale')

  return filled
}
