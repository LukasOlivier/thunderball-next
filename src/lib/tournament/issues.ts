import { isConsolation, isPoule, sectionOf } from './sections'
import { parseTime } from './time'
import type { Match } from './types'

/** A problem in the schedule, with the keys of the matches that cause it. */
export type Issue = { message: string; keys: string[] }

type Team = { id?: string; name: string }

/** Rounds that have to be played one after the other. */
const roundOrder = [
  ['Kwartfinale', 'Halve finale', 'Finale'],
  ['Halve finale', 'Losers Finale'],
  ['Verliezers kwartfinale', 'Verliezers halve finale', 'Verliezers finale'],
]

const issue = (message: string, matches: Match[] = []): Issue => ({ message, keys: matches.map((m) => m.key) })
const labelOf = (match: Match) => `${sectionOf(match.pool)} ${match.time}`.trim()
const teamsOf = (match: Match) => [match.team1, match.team2].filter(Boolean)
const isPouleMatch = (match: Match) => isPoule(sectionOf(match.pool))
const unique = <T>(values: T[]) => [...new Set(values)]

/** Groups matches by key and only keeps the groups with more than one match. */
function duplicates(matches: Match[], keysOf: (match: Match) => string[]): [string, Match[]][] {
  const groups = new Map<string, Match[]>()
  for (const match of matches) {
    for (const key of keysOf(match)) groups.set(key, [...(groups.get(key) ?? []), match])
  }
  return [...groups].filter(([, found]) => found.length > 1)
}

type NameOf = (teamId: string) => string

function findIncompleteMatches(matches: Match[], nameOf: NameOf): Issue[] {
  return matches.flatMap((m) => {
    const label = labelOf(m)
    const messages = [
      m.time && parseTime(m.time) === null && 'ongeldig uur, gebruik bijvoorbeeld 9u40',
      m.time && !m.field && 'geen veld gekozen',
      !m.time && (m.field || m.score) && 'geen uur ingevuld',
      m.team1 && m.team1 === m.team2 && `${nameOf(m.team1)} speelt tegen zichzelf`,
      isPouleMatch(m) && (!m.team1 || !m.team2) && 'ploeg ontbreekt',
    ]
    return messages.filter(Boolean).map((message) => issue(`${label}: ${message}`, [m]))
  })
}

function findDoubleBookings(timed: Match[], nameOf: NameOf): Issue[] {
  const fields = duplicates(timed, (m) => (m.field ? [`${parseTime(m.time)}|${m.field}`] : []))
  const teams = duplicates(timed, (m) => unique(teamsOf(m)).map((team) => `${parseTime(m.time)}|${team}`))
  return [
    ...fields.map(([, found]) => issue(`${found[0].field} is dubbel geboekt om ${found[0].time}`, found)),
    ...teams.map(([key, found]) =>
      issue(`${nameOf(key.split('|')[1])} speelt ${found.length} wedstrijden tegelijk om ${found[0].time}`, found),
    ),
  ]
}

function findPouleIssues(pouleMatches: Match[], teams: Team[], nameOf: NameOf): Issue[] {
  const membersOf = (poule: string) => new Set(pouleMatches.filter((m) => sectionOf(m.pool) === poule).flatMap(teamsOf))

  const perTeam = teams.flatMap(({ id = '', name }) => {
    const own = pouleMatches.filter((m) => teamsOf(m).includes(id))
    const poules = unique(own.map((m) => sectionOf(m.pool)))
    if (!own.length) return issue(`${name} staat in geen enkele poule-wedstrijd`)
    if (poules.length > 1) return issue(`${name} speelt in meerdere poules: ${poules.join(', ')}`, own)
    const expected = membersOf(poules[0]).size - 1
    if (own.length === expected) return []
    return issue(`${name} speelt ${own.length} poule-wedstrijden, verwacht ${expected}`, own)
  })

  const rematches = duplicates(
    pouleMatches.filter((m) => m.team1 && m.team2 && m.team1 !== m.team2),
    (m) => [`${sectionOf(m.pool)}|${[m.team1, m.team2].sort().join('|')}`],
  ).map(([, found]) =>
    issue(`${nameOf(found[0].team1)} en ${nameOf(found[0].team2)} spelen meer dan eens tegen elkaar`, found),
  )

  return [...perTeam, ...rematches]
}

function findKnockoutIssues(knockoutMatches: Match[], teams: Team[], nameOf: NameOf): Issue[] {
  const repeated = duplicates(knockoutMatches, (m) => teamsOf(m).map((team) => `${sectionOf(m.pool)}|${team}`)).map(
    ([key, found]) => {
      const [round, team] = key.split('|')
      return issue(`${nameOf(team)} staat meer dan eens in ${round}`, found)
    },
  )

  const inBothBrackets = teams.flatMap(({ id = '', name }) => {
    const own = knockoutMatches.filter((m) => teamsOf(m).includes(id))
    const brackets = new Set(own.map((m) => isConsolation(sectionOf(m.pool))))
    return brackets.size > 1 ? issue(`${name} staat zowel in de winnaars- als in de verliezersronde`, own) : []
  })

  return [...repeated, ...inBothBrackets]
}

function findOrderIssues(timed: Match[]): Issue[] {
  const inRound = (round: string) => timed.filter((m) => sectionOf(m.pool) === round)
  const startsTooEarly = (earlier: Match[], later: Match[]) =>
    later
      .filter((m) => earlier.some((e) => parseTime(e.time)! >= parseTime(m.time)!))
      .map((m) => issue(`${labelOf(m)} start niet na de vorige ronde`, [m]))

  const pouleMatches = timed.filter(isPouleMatch)
  return [
    ...roundOrder.flatMap((rounds) =>
      rounds.slice(1).flatMap((round, i) => startsTooEarly(inRound(rounds[i]), inRound(round))),
    ),
    ...startsTooEarly(pouleMatches, inRound('Kwartfinale')),
    ...startsTooEarly(pouleMatches, inRound('Verliezers kwartfinale')),
  ]
}

export function findIssues(matches: Match[], teams: Team[]): Issue[] {
  const nameOf: NameOf = (id) => teams.find((team) => team.id === id)?.name ?? 'Onbekende ploeg'
  const timed = matches.filter((m) => parseTime(m.time) !== null)
  const pouleMatches = matches.filter(isPouleMatch)
  const knockoutMatches = matches.filter((m) => !isPouleMatch(m))

  return [
    ...findIncompleteMatches(matches, nameOf),
    ...findDoubleBookings(timed, nameOf),
    ...findPouleIssues(pouleMatches, teams, nameOf),
    ...findKnockoutIssues(knockoutMatches, teams, nameOf),
    ...findOrderIssues(timed),
  ]
}
