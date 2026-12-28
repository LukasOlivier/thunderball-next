import { section, type Match } from './tournament'

export type Issue = { message: string; keys: string[] }

const minutes = (time: string) => {
  const m = time.trim().match(/^([01]?\d|2[0-3])u([0-5]\d)?$/)
  return m ? Number(m[1]) * 60 + Number(m[2] ?? 0) : null
}

export function findIssues(matches: Match[], teams: { id?: string; name: string }[]) {
  const issues: Issue[] = []
  const add = (message: string, list: Match[] = []) => issues.push({ message, keys: list.map((m) => m.key) })
  const name = (id: string) => teams.find((t) => t.id === id)?.name ?? 'Onbekende ploeg'
  const label = (m: Match) => `${section(m.pool)} ${m.time}`.trim()
  const sides = (m: Match) => [m.team1, m.team2].filter(Boolean)
  const group = (list: Match[], keys: (m: Match) => string[]) => {
    const map = new Map<string, Match[]>()
    for (const m of list) for (const key of keys(m)) map.set(key, [...(map.get(key) ?? []), m])
    return [...map].filter(([, found]) => found.length > 1)
  }
  const poule = matches.filter((m) => section(m.pool).startsWith('Poule'))

  for (const m of matches) {
    if (m.time && minutes(m.time) === null) add(`${label(m)}: ongeldig uur, gebruik bijvoorbeeld 9u40`, [m])
    if (m.time && !m.field) add(`${label(m)}: geen veld gekozen`, [m])
    if (!m.time && (m.field || m.score)) add(`${label(m)}: geen uur ingevuld`, [m])
    if (m.team1 && m.team1 === m.team2) add(`${label(m)}: ${name(m.team1)} speelt tegen zichzelf`, [m])
    if (section(m.pool).startsWith('Poule') && (!m.team1 || !m.team2)) add(`${label(m)}: ploeg ontbreekt`, [m])
  }

  const timed = matches.filter((m) => minutes(m.time) !== null)
  for (const [, found] of group(timed, (m) => (m.field ? [`${minutes(m.time)}|${m.field}`] : [])))
    add(`${found[0].field} is dubbel geboekt om ${found[0].time}`, found)
  for (const [key, found] of group(timed, (m) => [...new Set(sides(m))].map((team) => `${minutes(m.time)}|${team}`)))
    add(`${name(key.split('|')[1])} speelt ${found.length} wedstrijden tegelijk om ${found[0].time}`, found)

  const poules = [...new Set(poule.map((m) => section(m.pool)))]
  const members = new Map(poules.map((p) => [p, new Set(poule.filter((m) => section(m.pool) === p).flatMap(sides))]))
  for (const team of teams) {
    const id = team.id ?? ''
    const own = poule.filter((m) => sides(m).includes(id))
    const inPoules = [...new Set(own.map((m) => section(m.pool)))]
    if (!own.length) add(`${team.name} staat in geen enkele poule-wedstrijd`)
    else if (inPoules.length > 1) add(`${team.name} speelt in meerdere poules: ${inPoules.join(', ')}`, own)
    else {
      const expected = members.get(inPoules[0])!.size - 1
      if (own.length !== expected) add(`${team.name} speelt ${own.length} poule-wedstrijden, verwacht ${expected}`, own)
    }
  }
  for (const [, found] of group(
    poule.filter((m) => m.team1 && m.team2 && m.team1 !== m.team2),
    (m) => [`${section(m.pool)}|${[m.team1, m.team2].sort().join('|')}`],
  ))
    add(`${name(found[0].team1)} en ${name(found[0].team2)} spelen meer dan eens tegen elkaar`, found)

  const knockout = matches.filter((m) => !section(m.pool).startsWith('Poule'))
  for (const [key, found] of group(knockout, (m) => sides(m).map((team) => `${section(m.pool)}|${team}`)))
    add(`${name(key.split('|')[1])} staat meer dan eens in ${key.split('|')[0]}`, found)
  for (const team of teams) {
    const own = knockout.filter((m) => sides(m).includes(team.id ?? ''))
    if (new Set(own.map((m) => section(m.pool).startsWith('Verliezers'))).size > 1)
      add(`${team.name} staat zowel in de winnaars- als in de verliezersronde`, own)
  }

  const order = [
    ['Kwartfinale', 'Halve finale', 'Finale'],
    ['Halve finale', 'Losers Finale'],
    ['Verliezers kwartfinale', 'Verliezers halve finale', 'Verliezers finale'],
  ]
  const inRound = (round: string) => timed.filter((m) => section(m.pool) === round)
  const after = (earlier: Match[], later: Match[]) => {
    for (const m of later)
      if (earlier.some((e) => minutes(e.time)! >= minutes(m.time)!))
        add(`${label(m)} start niet na de vorige ronde`, [m])
  }
  for (const rounds of order) rounds.slice(1).forEach((round, i) => after(inRound(rounds[i]), inRound(round)))
  const groupStage = timed.filter((m) => section(m.pool).startsWith('Poule'))
  after(groupStage, inRound('Kwartfinale'))
  after(groupStage, inRound('Verliezers kwartfinale'))

  return issues
}
