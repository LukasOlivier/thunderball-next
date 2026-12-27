import type { CollectionConfig } from 'payload'

export const Teams: CollectionConfig = {
  slug: 'teams',
  labels: { singular: 'Ploeg', plural: 'Ploegen' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'points'] },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', label: 'Naam', required: true, unique: true },
    { name: 'points', type: 'number', label: 'Punten', required: true, defaultValue: 0 },
  ],
}

export const Matches: CollectionConfig = {
  slug: 'matches',
  labels: { singular: 'Wedstrijd', plural: 'Wedstrijden' },
  admin: { defaultColumns: ['time', 'pool', 'team1', 'team2', 'score', 'field'] },
  defaultSort: 'time',
  access: { read: () => true },
  fields: [
    { name: 'time', type: 'text', label: 'Tijdstip', required: true, admin: { description: 'Bijvoorbeeld 9u35' } },
    { name: 'pool', type: 'text', label: 'Poule', required: true },
    { name: 'team1', type: 'relationship', label: 'Ploeg 1', relationTo: 'teams', required: true },
    { name: 'team2', type: 'relationship', label: 'Ploeg 2', relationTo: 'teams', required: true },
    { name: 'score', type: 'text', label: 'Score', admin: { description: 'Bijvoorbeeld 2-1' } },
    { name: 'field', type: 'text', label: 'Veld' },
  ],
}
