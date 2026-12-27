import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";
import { Matches, Teams } from "./collections/schedule";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  admin: { user: "users", importMap: { baseDir: dirname } },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  sharp,
  db: postgresAdapter({
    pool: { connectionString: process.env.POSTGRES_URL || "" },
  }),
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  collections: [
    Teams,
    Matches,
    { slug: "users", auth: true, fields: [] },
    {
      slug: "media",
      access: { read: () => true },
      upload: true,
      fields: [{ name: "alt", type: "text", required: true }],
    },
    {
      slug: "sponsors",
      orderable: true,
      admin: { useAsTitle: "name" },
      access: { read: () => true },
      fields: [
        { name: "name", type: "text", required: true },
        { name: "url", type: "text", required: true },
        { name: "logo", type: "upload", relationTo: "media", required: true },
      ],
    },
  ],
  globals: [
    {
      slug: "site",
      access: { read: () => true },
      fields: [
        { name: "date", type: "text" },
        { name: "registrationLink", type: "text" },
        {
          name: "instagramUrl",
          type: "text",
          defaultValue: "https://www.instagram.com/thunderball_2026",
        },
        {
          name: "facebookUrl",
          type: "text",
          defaultValue: "https://fb.me/e/5qUhkqeeo",
        },
        { name: "showDisclaimer", type: "checkbox" },
        {
          name: "features",
          type: "array",
          maxRows: 3,
          fields: [
            { name: "title", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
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
          defaultValue: "Van Interne Traditie tot Publiek Evenement",
        },
        {
          name: "story",
          type: "textarea",
          defaultValue:
            "Thunderball begon als een kleinschalig evenement, georganiseerd door onze Hernieuwers (+16-werking) van KSA Izegem. Wat ooit een interne traditie was, is nu uitgegroeid tot een groot publiek evenement. Voor de allereerste keer nodigen we iedereen uit om mee te doen aan deze unieke ervaring. Samen brengen we de spanning en passie van Thunderball naar een breder publiek!",
        },
        { name: "storyImage", type: "upload", relationTo: "media" },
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
