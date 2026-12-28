'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import type { Schedule as ScheduleData, ScheduleMatch, ScheduleTeam } from '@/lib/queries'
import { isPoule } from '@/lib/tournament/sections'
import type { Site } from '@/payload-types'
import MatchCard, { fieldNumber } from './MatchCard'

// Value of the `pool` query parameter; the visible label comes from the CMS.
const ALL_POOLS = 'Alle'
const KNOCKOUT = 'Knockout'
const REFRESH_INTERVAL = 10_000

type Labels = Pick<Site, 'scheduleTitle' | 'allPoolsLabel' | 'knockoutLabel' | 'fieldHeading' | 'pointsSuffix'>

function poulesOf(matches: ScheduleMatch[]): string[] {
  const poules = new Set(matches.map((match) => match.pool).filter(isPoule))
  return [...poules].sort((a, b) => a.localeCompare(b, 'nl', { numeric: true }))
}

/** Every field in use, with matches that have none last. */
function fieldsOf(matches: ScheduleMatch[]): string[] {
  const fields = new Set(matches.map((match) => match.field))
  return [...fields].sort((a, b) => Number(!a) - Number(!b) || a.localeCompare(b, 'nl', { numeric: true }))
}

// Shared by the header and every row, so their columns line up.
const ROW = 'lg:grid lg:grid-cols-[4rem_minmax(0,1fr)] lg:gap-2'
const COLUMNS = 'lg:grid-cols-[repeat(var(--fields),minmax(0,1fr))]'

/** Groups matches that are already in playing order by their start time. */
function byTime(matches: ScheduleMatch[]): [string, ScheduleMatch[]][] {
  const groups = new Map<string, ScheduleMatch[]>()
  for (const match of matches) groups.set(match.time, [...(groups.get(match.time) ?? []), match])
  return [...groups].map(([time, group]) => [time, group.sort((a, b) => a.field.localeCompare(b.field))])
}

type Props = ScheduleData & {
  labels: Labels
  title: string
  /** Shown between the title and the matches. */
  children: React.ReactNode
}

export default function Schedule({ matches, standings, labels, title, children }: Props) {
  const router = useRouter()
  const selected = useSearchParams().get('pool') ?? ALL_POOLS

  // Keeps scores up to date, but not while the page is in the background.
  useEffect(() => {
    const refreshIfVisible = () => {
      if (document.visibilityState === 'visible') router.refresh()
    }
    const id = setInterval(refreshIfVisible, REFRESH_INTERVAL)
    document.addEventListener('visibilitychange', refreshIfVisible)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', refreshIfVisible)
    }
  }, [router])

  const showAll = selected === ALL_POOLS
  const visible = matches.filter(
    (match) => showAll || (selected === KNOCKOUT ? !isPoule(match.pool) : match.pool === selected),
  )
  // Taken from all matches, so the columns stay put while filtering.
  const fields = fieldsOf(matches)
  const gridStyle = { '--fields': fields.length } as React.CSSProperties

  const filters = [
    { value: ALL_POOLS, label: labels.allPoolsLabel },
    ...poulesOf(matches).map((poule) => ({ value: poule, label: poule })),
    ...(matches.some((match) => !isPoule(match.pool)) ? [{ value: KNOCKOUT, label: labels.knockoutLabel }] : []),
  ]

  const pointsOf = (team?: ScheduleTeam) =>
    isPoule(selected) && team ? `${standings[team.id]?.points ?? 0} ${labels.pointsSuffix}` : undefined

  const selectPool = (pool: string) => {
    window.history.replaceState(null, '', `?pool=${encodeURIComponent(pool)}`)
  }

  // On wide screens the filters move up next to the title, above the children.
  return (
    <div className="flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
      <h1 className="mb-6 text-3xl font-bold text-primary md:text-4xl">{title}</h1>
      <div className="lg:order-2 lg:w-full">{children}</div>
      <h2 className="mb-4 text-xl font-semibold lg:hidden">{labels.scheduleTitle}</h2>
      <div className="mb-4 flex flex-wrap gap-2 lg:order-1 lg:mb-6">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === selected}
            onClick={() => selectPool(value)}
            className={`min-h-11 whitespace-nowrap rounded-full border border-primary px-4 text-sm ${value === selected ? 'bg-primary text-white' : 'bg-white text-primary'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="lg:order-3 lg:w-full" style={gridStyle}>
        <div aria-hidden className={`mb-2 hidden ${ROW}`}>
          <div />
          <div className={`grid gap-2 ${COLUMNS}`}>
            {fields.map((field) => (
              <div
                key={field}
                className="rounded-lg bg-primary py-2 text-center text-sm font-bold text-white empty:invisible"
              >
                {field && `${labels.fieldHeading} ${fieldNumber(field, labels.fieldHeading)}`}
              </div>
            ))}
          </div>
        </div>
        {byTime(visible).map(([time, group]) => (
          <div key={time} className={`mb-4 lg:mb-2 ${ROW}`}>
            <h3 className="mb-2 font-bold text-primary lg:mb-0 lg:self-center">{time}</h3>
            <ul className={`grid gap-2 md:grid-cols-2 ${COLUMNS}`}>
              {group.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  fieldWord={labels.fieldHeading}
                  column={fields.indexOf(match.field) + 1}
                  caption={match.pool}
                  noteFor={pointsOf}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
