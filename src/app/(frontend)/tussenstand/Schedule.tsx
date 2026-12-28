'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { Schedule as ScheduleData, ScheduleMatch, ScheduleTeam } from '@/lib/queries'
import { parseScore } from '@/lib/tournament/score'
import { isPoule } from '@/lib/tournament/sections'
import type { Site } from '@/payload-types'

// Value of the `pool` query parameter; the visible label comes from the CMS.
const ALL_POOLS = 'Alle'
const REFRESH_INTERVAL = 10_000

type Labels = Pick<
  Site,
  | 'scheduleTitle'
  | 'liveOnLabel'
  | 'liveOffLabel'
  | 'allPoolsLabel'
  | 'timeHeading'
  | 'poolHeading'
  | 'team1Heading'
  | 'team2Heading'
  | 'scoreHeading'
  | 'fieldHeading'
  | 'pointsSuffix'
>

function poolRank(pool: string): number {
  if (pool.includes('Halve finale')) return 2
  if (pool.includes('Kwartfinale')) return 1
  if (pool.includes('Finale')) return 3
  return 0
}

function poolsOf(matches: ScheduleMatch[]): string[] {
  const pools = new Set(matches.map((match) => match.pool).filter(Boolean))
  return [...pools].sort((a, b) => poolRank(a) - poolRank(b) || a.localeCompare(b))
}

/** Whether each team lost the match. */
function lostBy(score: string): [boolean, boolean] {
  const goals = parseScore(score)
  return goals ? [goals[0] < goals[1], goals[1] < goals[0]] : [false, false]
}

type TeamCellProps = { team?: ScheduleTeam; points?: number; pointsSuffix: string; lost: boolean }

function TeamCell({ team, points, pointsSuffix, lost }: TeamCellProps) {
  return (
    <td className={`px-4 py-3 ${lost ? 'text-red-800' : ''}`}>
      {team?.name}
      {points !== undefined && (
        <span className="ml-2 text-zinc-500">
          ({points} {pointsSuffix})
        </span>
      )}
    </td>
  )
}

export default function Schedule({ matches, points, labels }: ScheduleData & { labels: Labels }) {
  const headings = [
    labels.timeHeading,
    labels.poolHeading,
    labels.team1Heading,
    labels.team2Heading,
    labels.scoreHeading,
    labels.fieldHeading,
  ]
  const router = useRouter()
  const selected = useSearchParams().get('pool') ?? ALL_POOLS
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (!live) return
    const id = setInterval(() => router.refresh(), REFRESH_INTERVAL)
    return () => clearInterval(id)
  }, [live, router])

  const showAll = selected === ALL_POOLS
  const showPoints = !showAll && isPoule(selected)
  const showLosers = !showAll && !isPoule(selected)
  const visible = showAll ? matches : matches.filter((match) => match.pool === selected)

  const pointsOf = (team?: ScheduleTeam) => (showPoints ? ((team && points[team.id]) ?? 0) : undefined)

  const selectPool = (pool: string) => {
    window.history.replaceState(null, '', `?pool=${encodeURIComponent(pool)}`)
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">{labels.scheduleTitle}</h2>
        <button
          type="button"
          aria-pressed={live}
          onClick={() => setLive(!live)}
          className={`rounded-md px-4 py-2 text-sm ${live ? 'bg-green-600 text-white' : 'bg-zinc-200'}`}
        >
          {live ? labels.liveOnLabel : labels.liveOffLabel}
        </button>
      </div>
      <div className="mb-6 flex gap-1 overflow-x-auto border-b">
        {[ALL_POOLS, ...poolsOf(matches)].map((pool) => (
          <button
            key={pool}
            type="button"
            aria-pressed={pool === selected}
            onClick={() => selectPool(pool)}
            className={`whitespace-nowrap px-4 py-2 text-sm ${pool === selected ? 'border-b-2 border-zinc-900 font-medium' : 'text-zinc-600'}`}
          >
            {pool === ALL_POOLS ? labels.allPoolsLabel : pool}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full whitespace-nowrap text-left">
          <thead className="bg-zinc-50 text-xs text-zinc-500">
            <tr>
              {headings.map((heading, i) => (
                <th key={i} className="px-4 py-3">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {visible.map((match) => {
              const [lost1, lost2] = showLosers ? lostBy(match.score) : [false, false]
              return (
                <tr key={match.id}>
                  <td className="px-4 py-3 font-medium">{match.time}</td>
                  <td className="px-4 py-3 text-zinc-500">{match.pool}</td>
                  <TeamCell
                    team={match.team1}
                    points={pointsOf(match.team1)}
                    pointsSuffix={labels.pointsSuffix}
                    lost={lost1}
                  />
                  <TeamCell
                    team={match.team2}
                    points={pointsOf(match.team2)}
                    pointsSuffix={labels.pointsSuffix}
                    lost={lost2}
                  />
                  <td className="px-4 py-3">{match.score || '—'}</td>
                  <td className="px-4 py-3">{match.field}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}
