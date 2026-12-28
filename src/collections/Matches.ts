import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'
import { SCORE_PATTERN } from '../lib/tournament/score'
import { limitKnockoutRound } from './hooks/limitKnockoutRound'

export const Matches: CollectionConfig = {
  slug: 'matches',
  labels: { singular: 'Wedstrijd', plural: 'Wedstrijden' },
  admin: {
    hidden: true,
    defaultColumns: ['time', 'pool', 'team1', 'team2', 'score', 'field'],
  },
  defaultSort: 'time',
  access: { read: anyone },
  hooks: { beforeValidate: [limitKnockoutRound] },
  fields: [
    { name: 'time', type: 'text', label: 'Tijd', admin: { description: 'Bijvoorbeeld 9u35' } },
    { name: 'slot', type: 'number', admin: { hidden: true } },
    { name: 'pool', type: 'text', label: 'Poule', required: true },
    { name: 'team1', type: 'relationship', label: 'Ploeg 1', relationTo: 'teams' },
    { name: 'team2', type: 'relationship', label: 'Ploeg 2', relationTo: 'teams' },
    {
      name: 'score',
      type: 'text',
      label: 'Uitslag',
      validate: (value: string | null | undefined) => !value || SCORE_PATTERN.test(value) || 'Gebruik het formaat 2-1',
      admin: { description: 'Bijvoorbeeld 2-1' },
    },
    { name: 'field', type: 'text', label: 'Veld' },
  ],
}
