import type { TextField } from 'payload'

export const uniqueName: TextField = {
  name: 'name',
  type: 'text',
  label: 'Naam',
  required: true,
  unique: true,
}
