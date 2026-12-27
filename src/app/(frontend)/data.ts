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
  for (const m of matches.docs as any[]) {
    const score = m.score?.match(/(\d+)\s*-\s*(\d+)/)
    if (!score || !m.pool.toLowerCase().startsWith('poule')) continue
    const [home, away] = [Number(score[1]), Number(score[2])]
    const add = (name: string | undefined, value: number) => {
      if (name) points.set(name, (points.get(name) ?? 0) + value)
    }
    add(m.team1?.name, home > away ? 3 : home === away ? 1 : 0)
    add(m.team2?.name, away > home ? 3 : home === away ? 1 : 0)
  }
  return [
    ...matches.docs.map((m: any) => ({
      Time: m.time ?? '',
      Pool: m.pool ?? '',
      'Team 1': m.team1?.name ?? '',
      'Team 2': m.team2?.name ?? '',
      Uitslag: m.score ?? '',
      Field: m.field ?? '',
    })),
    ...teams.docs.map((t: any) => ({ Ploegnaam: t.name, 'Totaal Punten': String(points.get(t.name) ?? 0) })),
  ]
}
