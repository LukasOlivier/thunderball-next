import type { CollectionConfig } from 'payload'

export const Teams: CollectionConfig = {
  slug: 'teams',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'points'] },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true },
    { name: 'points', type: 'number', required: true, defaultValue: 0 },
  ],
}

export const Matches: CollectionConfig = {
  slug: 'matches',
  admin: { defaultColumns: ['time', 'pool', 'team1', 'team2', 'score', 'field'] },
  defaultSort: 'time',
  access: { read: () => true },
  fields: [
    { name: 'time', type: 'text', required: true, admin: { description: 'Bijvoorbeeld 9u35' } },
    { name: 'pool', type: 'text', required: true },
    { name: 'team1', type: 'relationship', relationTo: 'teams', required: true },
    { name: 'team2', type: 'relationship', relationTo: 'teams', required: true },
    { name: 'score', type: 'text', admin: { description: 'Bijvoorbeeld 2-1' } },
    { name: 'field', type: 'text' },
  ],
}
