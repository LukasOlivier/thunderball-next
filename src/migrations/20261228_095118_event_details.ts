import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// `next dev` may already have added these columns, because Payload pushes the schema there.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "event_start" timestamp(3) with time zone;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "location_name" varchar;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "location_street" varchar;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "location_postal_code" varchar;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "location_city" varchar;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "standings_button_label" varchar DEFAULT 'Bekijk de tussenstand' NOT NULL;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" DROP COLUMN "event_start";
  ALTER TABLE "site" DROP COLUMN "location_name";
  ALTER TABLE "site" DROP COLUMN "location_street";
  ALTER TABLE "site" DROP COLUMN "location_postal_code";
  ALTER TABLE "site" DROP COLUMN "location_city";
  ALTER TABLE "site" DROP COLUMN "standings_button_label";`)
}
