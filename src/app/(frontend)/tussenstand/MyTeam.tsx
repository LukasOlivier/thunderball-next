'use client'

import Bolt from '@/components/site/Bolt'
import type { Schedule, ScheduleTeam } from '@/lib/queries'
import { parseScore } from '@/lib/tournament/score'
import type { Site } from '@/payload-types'
import MatchCard, { fieldName } from './MatchCard'
import { useMyTeam } from './useMyTeam'

type Labels = Pick<
  Site,
  | 'teamPickerLabel'
  | 'noTeamLabel'
  | 'nextMatchLabel'
  | 'versusLabel'
  | 'myDayTitle'
  | 'positionLabel'
  | 'fieldHeading'
  | 'pointsSuffix'
>

function teamsOf(matches: Schedule['matches']): ScheduleTeam[] {
  const teams = new Map<number, ScheduleTeam>()
  for (const { team1, team2 } of matches) {
    for (const team of [team1, team2]) if (team) teams.set(team.id, team)
  }
  return [...teams.values()].sort((a, b) => a.name.localeCompare(b.name, 'nl', { numeric: true }))
}

export default function MyTeam({ matches, standings, labels }: Schedule & { labels: Labels }) {
  const [chosen, choose] = useMyTeam()
  const teams = teamsOf(matches)
  // A remembered team may no longer exist.
  const team = teams.find(({ id }) => String(id) === chosen)

  const own = team ? matches.filter((match) => match.team1?.id === team.id || match.team2?.id === team.id) : []
  const next = own.find((match) => !parseScore(match.score))
  const opponent = next && (next.team1?.id === team?.id ? next.team2 : next.team1)
  const others = own.filter((match) => match !== next)
  const standing = team && standings[team.id]

  return (
    <section className="mb-10">
      <label htmlFor="team" className="mb-1 block text-sm text-primary">
        {labels.teamPickerLabel}
      </label>
      <select
        id="team"
        value={team ? chosen : ''}
        onChange={(event) => choose(event.target.value)}
        className="w-full rounded-lg border border-primary bg-white px-3 py-3 md:max-w-sm"
      >
        <option value="">{labels.noTeamLabel}</option>
        {teams.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>

      {next && (
        <div className="relative mt-4 overflow-hidden rounded-xl bg-primary p-5 text-white md:max-w-sm">
          <Bolt className="pointer-events-none absolute -right-3 -top-3 h-32 w-32 rotate-6 text-secondary/10" />
          <p className="text-sm">{labels.nextMatchLabel}</p>
          <p className="text-3xl font-bold">
            {[next.time, fieldName(next.field, labels.fieldHeading)].filter(Boolean).join(' · ')}
          </p>
          {opponent && (
            <p>
              {labels.versusLabel} {opponent.name}
            </p>
          )}
        </div>
      )}

      {others.length > 0 && (
        <>
          <h2 className="mb-2 mt-4 font-bold text-primary">{labels.myDayTitle}</h2>
          <ul className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
            {others.map((match) => (
              <MatchCard key={match.id} match={match} fieldWord={labels.fieldHeading} caption={match.time} />
            ))}
          </ul>
        </>
      )}

      {standing && (
        <p className="mt-4 text-primary">
          {labels.positionLabel}:{' '}
          <strong>
            {standing.position}e in {standing.pool}
          </strong>{' '}
          · {standing.points} {labels.pointsSuffix}
        </p>
      )}
    </section>
  )
}
