import { byTime } from '../../../lib/tournament/knockout'
import { isPoule, knockoutSize } from '../../../lib/tournament/sections'
import type { Match } from '../../../lib/tournament/types'
import MatchRow from './MatchRow'
import StandingsTable from './StandingsTable'
import { columns, type MatchValues, type Option } from './types'

type Props = {
  name: string
  matches: Match[]
  savedMatches: Map<string, Match>
  teams: Option[]
  fields: Option[]
  flagged: Set<string>
  onEdit: (key: string, values: Partial<MatchValues>) => void
  onSave: (key: string) => void
  onRemove: (key: string) => void
  onAdd: () => void
  onFill: () => void
}

/** Sorts by the saved values, so rows don't jump around while typing. Unsaved matches come last. */
function inSavedOrder(matches: Match[], savedMatches: Map<string, Match>): Match[] {
  const saved = matches.flatMap((match) => {
    const before = savedMatches.get(match.key)
    return before ? [{ match, before }] : []
  })
  return [
    ...saved.sort((a, b) => byTime(a.before, b.before)).map(({ match }) => match),
    ...matches.filter((match) => !savedMatches.has(match.key)),
  ]
}

export default function SectionCard({
  name,
  matches,
  savedMatches,
  teams,
  fields,
  flagged,
  onEdit,
  onSave,
  onRemove,
  onAdd,
  onFill,
}: Props) {
  const maxMatches = knockoutSize(name)
  const played = matches.filter((match) => match.score).length

  return (
    <section className="ws-card">
      <header>
        <h3>{name}</h3>
        <span>
          {played}/{matches.length} gespeeld
        </span>
        {maxMatches !== undefined && (
          <button type="button" className="ws-button ws-primary" onClick={onFill}>
            Invullen
          </button>
        )}
      </header>
      <div className="ws-scroll">
        <table className="ws-matches">
          <thead>
            <tr>
              {columns.map(({ key, label }) => (
                <th key={key} className={`ws-${key}`}>
                  {label}
                </th>
              ))}
              <th className="ws-remove" />
            </tr>
          </thead>
          <tbody>
            {inSavedOrder(matches, savedMatches).map((match) => (
              <MatchRow
                key={match.key}
                match={match}
                teams={teams}
                fields={fields}
                flagged={flagged.has(match.key)}
                needsWinner={!isPoule(name)}
                onEdit={(values) => onEdit(match.key, values)}
                onSave={() => onSave(match.key)}
                onRemove={() => onRemove(match.key)}
              />
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" className="ws-add" disabled={matches.length >= (maxMatches ?? Infinity)} onClick={onAdd}>
        + Wedstrijd
      </button>
      {isPoule(name) && <StandingsTable matches={matches} teams={teams} />}
    </section>
  )
}
