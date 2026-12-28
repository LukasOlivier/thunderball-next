import type { ScheduleMatch, ScheduleTeam } from '@/lib/queries'
import { parseScore } from '@/lib/tournament/score'

/** Prefixes a bare field name such as `1` with the word for field. */
export function fieldName(field: string, word: string): string {
  if (!field || field.toLowerCase().includes(word.toLowerCase())) return field
  return `${word.toLowerCase()} ${field}`
}

/** A field without the word for field, so `Veld 1` becomes `1`. */
export function fieldNumber(field: string, word: string): string {
  return field.replace(new RegExp(`^${word}\\s*`, 'i'), '')
}

type TeamRowProps = { team?: ScheduleTeam; goals?: number; winner: boolean; note?: string }

function TeamRow({ team, goals, winner, note }: TeamRowProps) {
  return (
    <div className={`flex items-baseline justify-between gap-3 ${winner ? 'font-bold' : ''}`}>
      <span className="min-w-0 break-words">
        {team?.name ?? '—'}
        {note && <span className="ml-2 text-xs font-normal text-zinc-500">{note}</span>}
      </span>
      <span className="tabular-nums">{goals}</span>
    </div>
  )
}

type MatchCardProps = {
  match: ScheduleMatch
  /** The word above the field number. */
  fieldWord: string
  /** Column of this card in the field grid on wide screens, where the badge is left out. */
  column?: number
  /** Small line above the teams. */
  caption: string
  /** Extra text behind a team name. */
  noteFor?: (team?: ScheduleTeam) => string | undefined
}

export default function MatchCard({ match, fieldWord, column, caption, noteFor }: MatchCardProps) {
  const goals = parseScore(match.score)
  const field = fieldNumber(match.field, fieldWord)
  return (
    <li
      style={{ '--column': column } as React.CSSProperties}
      className={`flex overflow-hidden rounded-xl border bg-white text-primary ${column ? 'lg:col-start-[var(--column)] lg:text-sm' : ''}`}
    >
      {field && (
        <div
          className={`flex w-14 shrink-0 flex-col items-center justify-center bg-primary px-1 text-center text-white ${column ? 'lg:hidden' : ''}`}
        >
          <span className="text-xs font-bold uppercase">{fieldWord}</span>
          <span className={`break-all font-bold ${field.length > 2 ? 'text-sm' : 'text-2xl leading-7'}`}>{field}</span>
        </div>
      )}
      <div className="min-w-0 flex-1 px-3 py-3">
        <p className="mb-1 text-xs text-zinc-500">{caption}</p>
        <TeamRow
          team={match.team1}
          goals={goals?.[0]}
          winner={!!goals && goals[0] > goals[1]}
          note={noteFor?.(match.team1)}
        />
        <TeamRow
          team={match.team2}
          goals={goals?.[1]}
          winner={!!goals && goals[1] > goals[0]}
          note={noteFor?.(match.team2)}
        />
      </div>
    </li>
  )
}
