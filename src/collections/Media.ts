import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Media', plural: 'Media' },
  access: { read: anyone },
  upload: true,
  fields: [{ name: 'alt', type: 'text', label: 'Alternatieve tekst', required: true }],
}
