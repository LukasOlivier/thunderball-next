import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import { populated, relationId } from './relations'
import { isPoule } from './tournament/sections'
import { standings } from './tournament/standings'
import { timeToMinutes } from './tournament/time'

export type ScheduleTeam = { id: number; name: string }

export type ScheduleMatch = {
  id: number
  time: string
  pool: string
  team1?: ScheduleTeam
  team2?: ScheduleTeam
  score: string
  field: string
}

export type Schedule = {
  /** Every match with a time, in playing order. */
  matches: ScheduleMatch[]
  /** Points from the poule stage by team id. */
  points: Record<string, number>
}

/** Cached per request, because both the layout and the pages need it. */
export const getSite = cache(async () => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site', depth: 1 })
})

export async function getSponsors() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'sponsors', depth: 1, limit: 100, sort: '_order' })
  return docs
}

function toScheduleTeam(relation: Parameters<typeof populated<ScheduleTeam>>[0]): ScheduleTeam | undefined {
  const team = populated(relation)
  return team && { id: team.id, name: team.name }
}

export async function getSchedule(): Promise<Schedule> {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'matches', depth: 1, pagination: false })

  const results = docs
    .filter((match) => isPoule(match.pool))
    .map((match) => ({
      team1: relationId(match.team1),
      team2: relationId(match.team2),
      score: match.score ?? '',
    }))

  return {
    matches: docs
      .filter((match) => match.time)
      .map((match) => ({
        id: match.id,
        time: match.time ?? '',
        pool: match.pool,
        team1: toScheduleTeam(match.team1),
        team2: toScheduleTeam(match.team2),
        score: match.score ?? '',
        field: match.field ?? '',
      }))
      .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)),
    points: Object.fromEntries(standings(results).map(({ team, points }) => [team, points])),
  }
}
