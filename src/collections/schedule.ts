import { APIError, type CollectionConfig } from "payload";
import { knockout, section } from "../components/tournament";

export const Teams: CollectionConfig = {
  slug: "teams",
  labels: { singular: "Ploeg", plural: "Ploegen" },
  admin: { useAsTitle: "name", defaultColumns: ["name"] },
  access: { read: () => true },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Naam",
      required: true,
      unique: true,
    },
  ],
};

export const Matches: CollectionConfig = {
  slug: "matches",
  labels: { singular: "Wedstrijd", plural: "Wedstrijden" },
  hooks: {
    beforeValidate: [
      async ({ data, originalDoc, req }) => {
        if (!data?.pool) return data;
        const round = section(data.pool);
        const limit = knockout.find(([name]) => name === round)?.[1];
        if (
          !limit ||
          (originalDoc?.pool && section(originalDoc.pool) === round)
        )
          return data;
        const { docs } = await req.payload.find({
          collection: "matches",
          depth: 0,
          pagination: false,
          req,
        });
        if (
          docs.filter(
            (m: any) => section(m.pool) === round && m.id !== originalDoc?.id,
          ).length >= limit
        ) {
          throw new APIError(
            `${round} mag maximaal ${limit} wedstrijd(en) hebben`,
            400,
            undefined,
            true,
          );
        }
        return data;
      },
    ],
  },
  admin: {
    defaultColumns: ["time", "pool", "team1", "team2", "score", "field"],
  },
  defaultSort: "time",
  access: { read: () => true },
  fields: [
    {
      name: "time",
      type: "text",
      label: "Tijd",
      admin: { description: "Bijvoorbeeld 9u35" },
    },
    { name: "slot", type: "number", admin: { hidden: true } },
    { name: "pool", type: "text", label: "Poule", required: true },
    {
      name: "team1",
      type: "relationship",
      label: "Ploeg 1",
      relationTo: "teams",
    },
    {
      name: "team2",
      type: "relationship",
      label: "Ploeg 2",
      relationTo: "teams",
    },
    {
      name: "score",
      type: "text",
      label: "Uitslag",
      validate: (value: string | null | undefined) =>
        !value ||
        /^(0|[1-9]\d?)-(0|[1-9]\d?)$/.test(value) ||
        "Gebruik het formaat 2-1",
      admin: { description: "Bijvoorbeeld 2-1" },
    },
    { name: "field", type: "text", label: "Veld" },
  ],
};

const named = (
  slug: string,
  labels: { singular: string; plural: string },
): CollectionConfig => ({
  slug,
  labels,
  admin: { useAsTitle: "name" },
  access: { read: () => true },
  fields: [
    { name: "name", type: "text", label: "Naam", required: true, unique: true },
  ],
});

export const Poules = named("poules", {
  singular: "Poule",
  plural: "Poules",
});
export const PlayFields = named("playFields", {
  singular: "Veld",
  plural: "Velden",
});
