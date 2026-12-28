import type { Option } from './types'

/** Adds names that are used by matches but not configured, and sorts the result naturally. */
export function withUsedNames(configured: Option[], usedNames: string[]): Option[] {
  const known = new Set(configured.map((option) => option.name))
  const missing = [...new Set(usedNames)].filter((name) => name && !known.has(name))
  return [...configured, ...missing.map((name): Option => ({ name }))].sort((a, b) =>
    a.name.localeCompare(b.name, 'nl', { numeric: true }),
  )
}

/** The first `Poule n` that doesn't exist yet. */
export function nextPouleName(poules: Option[]): string {
  const names = new Set(poules.map((poule) => poule.name))
  let number = 1
  while (names.has(`Poule ${number}`)) number++
  return `Poule ${number}`
}
