import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'
import { uniqueName } from '../fields/uniqueName'

export const Poules: CollectionConfig = {
  slug: 'poules',
  labels: { singular: 'Poule', plural: 'Poules' },
  admin: { useAsTitle: 'name', hidden: true },
  access: { read: anyone },
  fields: [uniqueName],
}
