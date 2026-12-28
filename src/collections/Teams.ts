import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'
import { uniqueName } from '../fields/uniqueName'

export const Teams: CollectionConfig = {
  slug: 'teams',
  labels: { singular: 'Ploeg', plural: 'Ploegen' },
  admin: { useAsTitle: 'name', defaultColumns: ['name'], hidden: true },
  access: { read: anyone },
  fields: [uniqueName],
}
