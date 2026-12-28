export type Match = {
  key: string
  id?: number | string
  time: string
  pool: string
  field: string
  score: string
  team1: string
  team2: string
  slot?: number
}

export const sections = [
  'Poule 1',
  'Poule 2',
  'Poule 3',
  'Poule 4',
  'Kwartfinale',
  'Halve finale',
  'Finale',
  'Losers Finale',
  'Verliezers kwartfinale',
  'Verliezers halve finale',
  'Verliezers finale',
]

export function section(pool: string) {
  const name = pool.toLowerCase()
  if (name.includes('losers')) return 'Losers Finale'
  if (name.startsWith('poule')) return sections.find((s) => s.toLowerCase() === name.trim()) ?? pool
  const stage = name.includes('kwart') ? 'kwartfinale' : name.includes('halve') ? 'halve finale' : 'finale'
  const full = name.includes('liezers') ? `verliezers ${stage}` : stage
  return sections.find((s) => s.toLowerCase() === full) ?? pool
}

const minutes = (time: string) => {
  const m = time.match(/(\d+)u\s*(\d+)?/)
  return m ? Number(m[1]) * 60 + Number(m[2] ?? 0) : 0
}

export const byTime = (a: Match, b: Match) =>
  minutes(a.time) - minutes(b.time) || a.field.localeCompare(b.field) || (a.slot ?? 0) - (b.slot ?? 0)
const byField = (a: Match, b: Match) => a.field.localeCompare(b.field) || minutes(a.time) - minutes(b.time)

const bySlot = (fallback: typeof byTime) => (a: Match, b: Match) =>
  a.slot && b.slot ? a.slot - b.slot : fallback(a, b)

export const knockout: [string, number][] = [
  ['Kwartfinale', 4],
  ['Halve finale', 2],
  ['Finale', 1],
  ['Losers Finale', 1],
  ['Verliezers kwartfinale', 4],
  ['Verliezers halve finale', 2],
  ['Verliezers finale', 1],
]

export const parseScore = (score: string) => score.trim().match(/^(0|[1-9]\d?)-(0|[1-9]\d?)$/)

export function scoreError(m: Match) {
  if (!m.score.trim()) return ''
  if (!parseScore(m.score)) return 'Ongeldige score, gebruik bijvoorbeeld 2-1'
  if (!m.team1 || !m.team2) return 'Kies eerst beide ploegen'
  if (m.team1 === m.team2) return 'Een ploeg kan niet tegen zichzelf spelen'
  return ''
}

const goals = (score: string) =>
  score
    .match(/^(\d+)-(\d+)$/)
    ?.slice(1)
    .map(Number)

export function standings(matches: Match[]) {
  const table = new Map<string, { team: string; points: number; difference: number; scored: number }>()
  for (const m of matches) {
    const score = goals(m.score)
    ;[m.team1, m.team2].forEach((team, i) => {
      if (!team) return
      const row = table.get(team) ?? { team, points: 0, difference: 0, scored: 0 }
      if (score) {
        const own = score[i]
        const other = score[1 - i]
        row.points += own > other ? 3 : own === other ? 1 : 0
        row.difference += own - other
        row.scored += own
      }
      table.set(team, row)
    })
  }
  return [...table.values()].sort((a, b) => b.points - a.points || b.difference - a.difference || b.scored - a.scored)
}

const winner = (m?: Match) => {
  const score = m && goals(m.score)
  if (!m || !score || score[0] === score[1]) return ''
  return score[0] > score[1] ? m.team1 : m.team2
}

const loser = (m?: Match) => {
  const won = winner(m)
  if (!m || !won) return ''
  return won === m.team1 ? m.team2 : m.team1
}

export function fillKnockout(matches: Match[]) {
  const list = matches.map((m) => ({ ...m }))
  const of = (name: string, order = byTime) => list.filter((m) => section(m.pool) === name).sort(bySlot(order))
  const set = (m: Match | undefined, team1: string, team2: string) => {
    if (!m) return
    if (team1) m.team1 = team1
    if (team2) m.team2 = team2
  }
  const place = (poule: number, position: number) => {
    const played = of(`Poule ${poule}`)
    if (!played.length || played.some((m) => !goals(m.score))) return ''
    return standings(played)[position - 1]?.team ?? ''
  }

  of('Kwartfinale').forEach((m, i) => set(m, place(i + 1, 1), place(((i + 1) % 4) + 1, 2)))
  const consolation = [
    [1, 3, 2, 3],
    [2, 4, 3, 4],
    [3, 3, 4, 4],
    [4, 3, 1, 4],
  ]
  of('Verliezers kwartfinale').forEach((m, i) => {
    const [a, b, c, d] = consolation[i] ?? []
    if (a) set(m, place(a, b), place(c, d))
  })

  for (const prefix of ['', 'Verliezers ']) {
    const name = (stage: string) => sections.find((s) => s.toLowerCase() === `${prefix}${stage}`.toLowerCase()) ?? ''
    const quarters = of(name('kwartfinale'))
    const semis = of(name('halve finale'), byField)
    semis.forEach((m, i) => set(m, winner(quarters[i * 2]), winner(quarters[i * 2 + 1])))
    set(of(name('finale'))[0], winner(semis[0]), winner(semis[1]))
    if (!prefix) set(of('Losers Finale')[0], loser(semis[0]), loser(semis[1]))
  }
  return list
}
