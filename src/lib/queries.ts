import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import { populated, relationId } from './relations'
import { isPoule, sectionOf } from './tournament/sections'
import { standings } from './tournament/standings'
import { normalizeTime, timeToMinutes } from './tournament/time'
import type { MatchResult } from './tournament/types'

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

export type TeamStanding = { pool: string; position: number; points: number }

export type Schedule = {
  /** Every match with a time, in playing order. */
  matches: ScheduleMatch[]
  /** Position and points in the poule stage by team id. */
  standings: Record<string, TeamStanding>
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

  const poules = new Map<string, MatchResult[]>()
  for (const match of docs.filter((match) => isPoule(match.pool))) {
    const pool = sectionOf(match.pool)
    const results = poules.get(pool) ?? []
    results.push({ team1: relationId(match.team1), team2: relationId(match.team2), score: match.score ?? '' })
    poules.set(pool, results)
  }

  return {
    matches: docs
      .filter((match) => match.time)
      .map((match) => ({
        id: match.id,
        time: normalizeTime(match.time ?? ''),
        pool: match.pool,
        team1: toScheduleTeam(match.team1),
        team2: toScheduleTeam(match.team2),
        score: match.score ?? '',
        field: match.field ?? '',
      }))
      .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)),
    standings: Object.fromEntries(
      [...poules].flatMap(([pool, results]) =>
        standings(results).map(({ team, points }, i) => [team, { pool, position: i + 1, points }]),
      ),
    ),
  }
}
