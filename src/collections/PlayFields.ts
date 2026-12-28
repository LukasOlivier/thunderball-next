import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'
import { uniqueName } from '../fields/uniqueName'

export const PlayFields: CollectionConfig = {
  slug: 'playFields',
  labels: { singular: 'Veld', plural: 'Velden' },
  admin: { useAsTitle: 'name', hidden: true },
  access: { read: anyone },
  fields: [uniqueName],
}
