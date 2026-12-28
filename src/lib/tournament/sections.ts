/** Every section of the tournament, in display order. */
export const sections = [
  'Poule 1',
  'Poule 2',
  'Poule 3',
  'Poule 4',
  'Kwartfinale',
  'Halve finale',
  'Finale',
  'Losers Finale',
  'Verliezers kwartfinale',
  'Verliezers halve finale',
  'Verliezers finale',
]

/** Number of matches per knockout round. */
const knockoutSizes = new Map([
  ['Kwartfinale', 4],
  ['Halve finale', 2],
  ['Finale', 1],
  ['Losers Finale', 1],
  ['Verliezers kwartfinale', 4],
  ['Verliezers halve finale', 2],
  ['Verliezers finale', 1],
])

const findSection = (name: string) => sections.find((section) => section.toLowerCase() === name.toLowerCase())

export const isPoule = (name: string) => name.toLowerCase().startsWith('poule')

export const isConsolation = (name: string) => name.startsWith('Verliezers')

/** The maximum number of matches in a knockout round, or undefined for poules. */
export const knockoutSize = (name: string) => knockoutSizes.get(name)

/** Maps the free-text pool of a match to its canonical section name. */
export function sectionOf(pool: string): string {
  const name = pool.toLowerCase()
  if (name.includes('losers')) return 'Losers Finale'
  if (isPoule(name)) return findSection(name.trim()) ?? pool
  const stage = name.includes('kwart') ? 'kwartfinale' : name.includes('halve') ? 'halve finale' : 'finale'
  return findSection(name.includes('liezers') ? `verliezers ${stage}` : stage) ?? pool
}
