import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { payloadIconPicker } from 'payload-icon-picker'
import { nl } from 'payload/i18n/nl'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { Matches } from './collections/Matches'
import { Media } from './collections/Media'
import { PlayFields } from './collections/PlayFields'
import { Poules } from './collections/Poules'
import { Sponsors } from './collections/Sponsors'
import { Teams } from './collections/Teams'
import { Users } from './collections/Users'
import { Site } from './globals/Site'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  localization: {
    locales: ['en', 'nl'],
    defaultLocale: 'nl',
  },
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: {
      titleSuffix: ' - Thunderball',
      icons: [
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          url: '/favicon-32x32.png',
        },
        { rel: 'apple-touch-icon', url: '/apple-touch-icon.png' },
      ],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#default',
        Icon: '/components/admin/Icon#default',
      },
      views: {
        scores: {
          Component: '/components/admin/scores/ScoresView#default',
          path: '/scores',
        },
      },
      afterNavLinks: ['/components/admin/ScoresLink#default'],
    },
  },
  editor: lexicalEditor(),
  i18n: {
    fallbackLanguage: 'nl',
    supportedLanguages: { nl },
  },
  secret: process.env.PAYLOAD_SECRET || '',
  sharp,
  db: postgresAdapter({
    pool: { connectionString: process.env.POSTGRES_URL || '' },
  }),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  collections: [Teams, Matches, Poules, PlayFields, Users, Media, Sponsors],
  globals: [Site],
  plugins: [
    payloadIconPicker({
      iconPackProviderPath: '/components/admin/FeatureIconPackProvider#FeatureIconPackProvider',
    }),
    vercelBlobStorage({
      collections: { [Media.slug]: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
})
