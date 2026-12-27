import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { nl } from "payload/i18n/nl";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";
import { Matches, Teams } from "./collections/schedule";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  localization: {
    locales: ["en", "nl"],
    defaultLocale: "nl",
  },
  admin: { user: "users", importMap: { baseDir: dirname } },
  editor: lexicalEditor(),
  i18n: {
    fallbackLanguage: "nl",
    supportedLanguages: { nl },
  },
  secret: process.env.PAYLOAD_SECRET || "",
  sharp,
  db: postgresAdapter({
    pool: { connectionString: process.env.POSTGRES_URL || "" },
  }),
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  collections: [
    Teams,
    Matches,
    {
      slug: "users",
      labels: { singular: "Gebruiker", plural: "Gebruikers" },
      auth: true,
      fields: [],
    },
    {
      slug: "media",
      labels: { singular: "Media", plural: "Media" },
      access: { read: () => true },
      upload: true,
      fields: [
        { name: "alt", type: "text", label: "Alternatieve tekst", required: true },
      ],
    },
    {
      slug: "sponsors",
      labels: { singular: "Sponsor", plural: "Sponsors" },
      orderable: true,
      admin: { useAsTitle: "name" },
      access: { read: () => true },
      fields: [
        { name: "name", type: "text", label: "Naam", required: true },
        { name: "url", type: "text", label: "URL", required: true },
        {
          name: "logo",
          type: "upload",
          label: "Logo",
          relationTo: "media",
          required: true,
        },
      ],
    },
  ],
  globals: [
    {
      slug: "site",
      label: "Website",
      access: { read: () => true },
      fields: [
        { name: "date", type: "text", label: "Datum" },
        { name: "registrationLink", type: "text", label: "Registratielink" },
        {
          name: "instagramUrl",
          type: "text",
          label: "Instagram-URL",
          defaultValue: "https://www.instagram.com/thunderball_2026",
        },
        {
          name: "facebookUrl",
          type: "text",
          label: "Facebook-URL",
          defaultValue: "https://fb.me/e/5qUhkqeeo",
        },
        { name: "showDisclaimer", type: "checkbox", label: "Disclaimer tonen" },
        {
          name: "features",
          type: "array",
          label: "Kenmerken",
          maxRows: 3,
          fields: [
            { name: "title", type: "text", label: "Titel", required: true },
            {
              name: "description",
              type: "textarea",
              label: "Omschrijving",
              required: true,
            },
          ],
          defaultValue: [
            {
              title: "Spelregels",
              description:
                "Iedere ploeg bestaat uit minimaal 5 en maximaal 8 spelers. Deelnemers moeten minimaal 16 jaar oud zijn.",
            },
            {
              title: "Competities",
              description:
                "Er worden afzonderlijke competities georganiseerd voor mannen en vrouwen.",
            },
            {
              title: "Voor supporters",
              description:
                "Ook supporters maken kans op prijzen! Er is een beker voor de meest enthousiaste supportersgroep en een zuipbeker voor de dorstigste ploeg.",
            },
          ],
        },
        {
          name: "storyTitle",
          type: "text",
          label: "Verhaaltitel",
          defaultValue: "Van Interne Traditie tot Publiek Evenement",
        },
        {
          name: "story",
          type: "textarea",
          label: "Verhaal",
          defaultValue:
            "Thunderball begon als een kleinschalig evenement, georganiseerd door onze Hernieuwers (+16-werking) van KSA Izegem. Wat ooit een interne traditie was, is nu uitgegroeid tot een groot publiek evenement. Voor de allereerste keer nodigen we iedereen uit om mee te doen aan deze unieke ervaring. Samen brengen we de spanning en passie van Thunderball naar een breder publiek!",
        },
        {
          name: "storyImage",
          type: "upload",
          label: "Verhaalafbeelding",
          relationTo: "media",
        },
      ],
    },
  ],
  plugins: [
    vercelBlobStorage({
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
});
