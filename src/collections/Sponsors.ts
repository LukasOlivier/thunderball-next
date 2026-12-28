import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'

export const Sponsors: CollectionConfig = {
  slug: 'sponsors',
  labels: { singular: 'Sponsor', plural: 'Sponsors' },
  orderable: true,
  admin: { useAsTitle: 'name' },
  access: { read: anyone },
  fields: [
    { name: 'name', type: 'text', label: 'Naam', required: true },
    { name: 'url', type: 'text', label: 'URL', required: true },
    { name: 'logo', type: 'upload', label: 'Logo', relationTo: 'media', required: true },
  ],
}
