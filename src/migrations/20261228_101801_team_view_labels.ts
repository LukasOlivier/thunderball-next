import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// `next dev` may already have added these columns, because Payload pushes the schema there.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "knockout_label" varchar DEFAULT 'Knock-out' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "team_picker_label" varchar DEFAULT 'Kies je ploeg' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "no_team_label" varchar DEFAULT 'Geen ploeg gekozen' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "next_match_label" varchar DEFAULT 'Volgende wedstrijd' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "versus_label" varchar DEFAULT 'tegen' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "my_day_title" varchar DEFAULT 'Jouw dag' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "position_label" varchar DEFAULT 'Stand' NOT NULL;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" DROP COLUMN "knockout_label";
  ALTER TABLE "site" DROP COLUMN "team_picker_label";
  ALTER TABLE "site" DROP COLUMN "no_team_label";
  ALTER TABLE "site" DROP COLUMN "next_match_label";
  ALTER TABLE "site" DROP COLUMN "versus_label";
  ALTER TABLE "site" DROP COLUMN "my_day_title";
  ALTER TABLE "site" DROP COLUMN "position_label";`)
}
