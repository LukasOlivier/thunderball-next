import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  MigrateDownArgs,
  MigrateUpArgs,
  sql,
} from "@payloadcms/db-postgres";
import { featureIcons } from "../components/feature-icons";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "site_features" SET "icon" = 'trophy'
    WHERE "title" = 'Competities' AND "icon" = 'football';
    UPDATE "site_features" SET "icon" = 'beer'
    WHERE "title" = 'Voor supporters' AND "icon" = 'football';
  `);

  await db.execute(sql`
    ALTER TABLE "site_features" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "site_features"
      ALTER COLUMN "icon" TYPE jsonb
      USING jsonb_build_object('name', "icon"::text, 'svg', '');
  `);

  for (const [name, Icon] of Object.entries(featureIcons)) {
    const svg = renderToStaticMarkup(createElement(Icon));
    await db.execute(sql`
      UPDATE "site_features"
      SET "icon" = "icon" || jsonb_build_object('svg', ${svg}::text)
      WHERE "icon"->>'name' = ${name};
    `);
  }

  await db.execute(sql`
    DROP TYPE "public"."enum_site_features_icon";
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    CREATE TYPE "public"."enum_site_features_icon" AS ENUM(
      'football', 'trophy', 'beer', 'calendar', 'team', 'time',
      'location', 'info', 'award', 'shield', 'star'
    );
    ALTER TABLE "site_features"
      ALTER COLUMN "icon" TYPE "public"."enum_site_features_icon"
      USING ("icon"->>'name')::"public"."enum_site_features_icon";
    ALTER TABLE "site_features"
      ALTER COLUMN "icon" SET DEFAULT 'football';
  `);
}
