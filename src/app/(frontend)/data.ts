import config from '@payload-config'
import { getPayload } from 'payload'

export async function getSite() {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site', depth: 1 })
}

export async function getSponsors() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'sponsors', depth: 1, limit: 100, sort: '_order' })
  return docs
}

export async function getScheduleRows(): Promise<Record<string, string>[]> {
  const payload = await getPayload({ config })
  const [matches, teams] = await Promise.all([
    payload.find({ collection: 'matches', depth: 1, pagination: false }),
    payload.find({ collection: 'teams', pagination: false }),
  ])
  const points = new Map<string, number>()
  for (const m of matches.docs) {
    const score = m.score?.match(/(\d+)\s*-\s*(\d+)/)
    if (!score || !m.pool.toLowerCase().startsWith('poule')) continue
    const [home, away] = [Number(score[1]), Number(score[2])]
    const add = (name: string | undefined, value: number) => {
      if (name) points.set(name, (points.get(name) ?? 0) + value)
    }
    const team1 = typeof m.team1 === 'object' && m.team1 ? m.team1.name : undefined
    const team2 = typeof m.team2 === 'object' && m.team2 ? m.team2.name : undefined
    add(team1, home > away ? 3 : home === away ? 1 : 0)
    add(team2, away > home ? 3 : home === away ? 1 : 0)
  }
  return [
    ...matches.docs.map((m) => ({
      Time: m.time ?? '',
      Pool: m.pool ?? '',
      'Team 1': typeof m.team1 === 'object' && m.team1 ? m.team1.name : '',
      'Team 2': typeof m.team2 === 'object' && m.team2 ? m.team2.name : '',
      Uitslag: m.score ?? '',
      Field: m.field ?? '',
    })),
    ...teams.docs.map((team) => ({ Ploegnaam: team.name, 'Totaal Punten': String(points.get(team.name) ?? 0) })),
  ]
}
