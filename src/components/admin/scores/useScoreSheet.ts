import { useRef, useState } from 'react'
import { fillKnockout } from '../../../lib/tournament/knockout'
import { parseScore, scoreError } from '../../../lib/tournament/score'
import { knockoutSize, sectionOf } from '../../../lib/tournament/sections'
import type { Match } from '../../../lib/tournament/types'
import * as api from './api'
import {
  columns,
  type MatchValues,
  type Option,
  type OptionCollection,
  type OptionLists,
  type StoredMatch,
} from './types'

const emptyMatch = { time: '', team1: '', team2: '', score: '', field: '' }

const byKey = (matches: Match[]) => new Map(matches.map((match) => [match.key, match]))

function changedValues(next: Match, before: Match): Partial<MatchValues> {
  return Object.fromEntries(columns.filter(({ key }) => next[key] !== before[key]).map(({ key }) => [key, next[key]]))
}

/** State of the score sheet. Every change is saved through a queue, so requests never overtake each other. */
export function useScoreSheet(storedMatches: StoredMatch[], storedOptions: OptionLists) {
  const [matches, setMatches] = useState<Match[]>(() => storedMatches.map((m) => ({ ...m, key: String(m.id) })))
  const [savedMatches, setSavedMatches] = useState(() => byKey(matches))
  const [options, setOptions] = useState(storedOptions)
  const [status, setStatus] = useState('')

  // Queued tasks run after the render that created them, so they read the latest values from refs.
  const latest = useRef(matches)
  const saved = useRef(savedMatches)
  const queue = useRef(Promise.resolve())
  const newKeys = useRef(0)

  const replaceMatches = (next: Match[]) => {
    latest.current = next
    setMatches(next)
  }

  const editMatch = (key: string, values: Partial<Match>) =>
    replaceMatches(latest.current.map((match) => (match.key === key ? { ...match, ...values } : match)))

  const newMatch = (pool: string, slot?: number): Match => ({
    ...emptyMatch,
    key: `new-${newKeys.current++}`,
    pool,
    slot,
  })

  /** Runs a task after all earlier ones and reports its outcome in the status. */
  const enqueue = (task: () => Promise<string | void>) => {
    queue.current = queue.current.then(async () => {
      try {
        setStatus('Opslaan…')
        const message = await task()
        setStatus(message || 'Opgeslagen ✓')
      } catch (error) {
        setStatus(error instanceof Error && error.message ? error.message : 'Niet opgeslagen')
      }
    })
  }

  const persistMatch = async (key: string) => {
    const match = latest.current.find((m) => m.key === key)
    if (!match) return
    const error = scoreError(match)
    if (error) throw new Error(error)

    const next = { ...match, score: parseScore(match.score)?.join('-') ?? '' }
    const before = saved.current.get(key)
    let id = before?.id
    if (before?.id !== undefined) {
      const changes = changedValues(next, before)
      if (!Object.keys(changes).length) return
      await api.updateMatch(before.id, changes)
    } else {
      if (!next.slot && !next.time && !next.team1 && !next.team2) return
      const { time, team1, score, team2, field, pool, slot } = next
      id = await api.createMatch({ time, team1, score, team2, field, pool, slot })
    }

    saved.current = new Map(saved.current).set(key, { ...next, id })
    setSavedMatches(saved.current)
    editMatch(key, { id, score: next.score })
  }

  const saveMatch = (key: string) => enqueue(() => persistMatch(key))

  const addMatch = (pool: string) => replaceMatches([...latest.current, newMatch(pool)])

  const removeMatch = (key: string) => {
    if (!window.confirm('Deze wedstrijd verwijderen?')) return
    enqueue(async () => {
      const id = saved.current.get(key)?.id
      if (id !== undefined) await api.deleteMatch(id)
      replaceMatches(latest.current.filter((match) => match.key !== key))
    })
  }

  /** Creates the missing matches of a knockout round and fills in the teams that are already known. */
  const fillRound = (round: string, pouleCount: number) => {
    if (round.toLowerCase().endsWith('kwartfinale') && pouleCount !== 4) {
      setStatus('Het knock-outschema werkt enkel met 4 poules')
      return
    }
    if (!window.confirm(`${round} aanmaken en invullen?`)) return

    enqueue(async () => {
      const existing = latest.current
      const present = existing.filter((match) => sectionOf(match.pool) === round).length
      const missing = Math.max(0, (knockoutSize(round) ?? 0) - present)
      const before = [...existing, ...Array.from({ length: missing }, (_, i) => newMatch(round, present + i + 1))]
      const filled = fillKnockout(before).map((match, i) => (sectionOf(match.pool) === round ? match : before[i]))
      const changed = filled.filter(
        (match, i) => i >= existing.length || match.team1 !== before[i].team1 || match.team2 !== before[i].team2,
      )
      replaceMatches(filled)
      for (const match of changed) await persistMatch(match.key)
      return changed.length
        ? `${round} ingevuld ✓`
        : `Niets te wijzigen in ${round}: de vorige ronde is nog niet beslist of alles staat al ingevuld`
    })
  }

  const updateOptions = (collection: OptionCollection, update: (current: Option[]) => Option[]) =>
    setOptions((all) => ({ ...all, [collection]: update(all[collection]) }))

  const addOption = (collection: OptionCollection, name: string) =>
    enqueue(async () => {
      const id = await api.createOption(collection, name)
      updateOptions(collection, (current) => [...current, { id, name }])
    })

  const renameOption = (collection: OptionCollection, { id }: Option, name: string) => {
    if (!id) return
    enqueue(async () => {
      await api.renameOption(collection, id, name)
      updateOptions(collection, (current) => current.map((option) => (option.id === id ? { id, name } : option)))
    })
  }

  const removeOption = (collection: OptionCollection, { id, name }: Option) => {
    if (!id || !window.confirm(`${name} verwijderen?`)) return
    enqueue(async () => {
      await api.deleteOption(collection, id)
      updateOptions(collection, (current) => current.filter((option) => option.id !== id))
    })
  }

  return {
    matches,
    savedMatches,
    options,
    status,
    editMatch,
    saveMatch,
    addMatch,
    removeMatch,
    fillRound,
    addOption,
    renameOption,
    removeOption,
  }
}
