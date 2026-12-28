import { useState, type KeyboardEvent } from 'react'
import { isDraw, scoreError } from '../../../lib/tournament/score'
import { normalizeTime, toClock } from '../../../lib/tournament/time'
import type { Match } from '../../../lib/tournament/types'
import { columns, type MatchValues, type Option } from './types'

type Props = {
  match: Match
  teams: Option[]
  fields: Option[]
  flagged: boolean
  /** Knockout matches can't end in a draw. */
  needsWinner: boolean
  onEdit: (values: Partial<MatchValues>) => void
  onSave: () => void
  onRemove: () => void
}

/** Moves the focus up or down within the same column, or away when there is nothing left. */
function moveFocus(from: HTMLElement, step: 1 | -1) {
  const column = [...document.querySelectorAll<HTMLElement>(`[data-column="${from.dataset.column}"]`)]
  const next = column[column.indexOf(from) + step]
  if (next) next.focus()
  else from.blur()
}

function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
  if (event.key === 'Enter' || event.key === 'ArrowDown') moveFocus(event.currentTarget, 1)
  if (event.key === 'ArrowUp') moveFocus(event.currentTarget, -1)
}

const cleanScore = (value: string) => value.replace(/[^\d-]/g, '').slice(0, 5)

export default function MatchRow({ match, teams, fields, flagged, needsWinner, onEdit, onSave, onRemove }: Props) {
  const [focused, setFocused] = useState(false)
  const error = focused ? '' : scoreError(match)
  const warning = needsWinner && isDraw(match.score) ? 'Gelijkspel: kies zelf wie doorgaat' : ''

  const renderControl = (key: keyof MatchValues, label: string) => {
    const shared = {
      'data-column': key,
      'data-empty': match[key] ? undefined : true,
      'aria-label': label,
      value: match[key],
      onBlur: onSave,
    }
    switch (key) {
      case 'field':
        return (
          <select {...shared} onChange={(e) => onEdit({ field: e.target.value })}>
            <option value="" />
            {fields.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        )
      case 'team1':
      case 'team2':
        return (
          <select {...shared} onChange={(e) => onEdit({ [key]: e.target.value })}>
            <option value="">Nog niet bekend</option>
            {teams.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        )
      case 'score':
        return (
          <input
            {...shared}
            aria-invalid={!!error}
            placeholder="–"
            onFocus={(e) => e.target.select()}
            onChange={(e) => onEdit({ score: cleanScore(e.target.value) })}
            onKeyDown={handleKeyDown}
          />
        )
      case 'time':
        return (
          <input
            {...shared}
            type="time"
            value={toClock(match.time)}
            onChange={(e) => onEdit({ time: normalizeTime(e.target.value) })}
            // The arrow keys change the time here, so only Enter moves down.
            onKeyDown={(e) => e.key === 'Enter' && moveFocus(e.currentTarget, 1)}
          />
        )
    }
  }

  return (
    <>
      <tr className={flagged ? 'ws-flagged' : ''} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        {columns.map(({ key, label }) => (
          <td key={key} className={`ws-${key}`}>
            {renderControl(key, label)}
          </td>
        ))}
        <td className="ws-remove">
          <button type="button" aria-label="Verwijderen" onClick={onRemove}>
            ×
          </button>
        </td>
      </tr>
      {(error || warning) && (
        <tr className={error ? 'ws-error' : 'ws-warning'}>
          <td colSpan={columns.length + 1}>{error || warning}</td>
        </tr>
      )}
    </>
  )
}
