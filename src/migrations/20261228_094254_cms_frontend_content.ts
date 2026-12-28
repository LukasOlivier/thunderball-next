import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Databases that were used with `next dev` may already have these changes, because Payload pushes the schema there.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "site_title" varchar DEFAULT 'Thunderball - KSA Izegem' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "site_description" varchar DEFAULT 'Thunderball is een jaarlijks evenement georganiseerd door KSA Izegem.';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "share_image_id" integer;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "logo_id" integer;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "nav_home" varchar DEFAULT 'Home' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "nav_info" varchar DEFAULT 'Praktisch' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "nav_history" varchar DEFAULT 'Geschiedenis' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "nav_standings" varchar DEFAULT 'Tussenstand' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "hero_title" varchar DEFAULT 'Thunderball' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "organisation" varchar DEFAULT 'KSA Izegem';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "hero_text" varchar DEFAULT 'Verzamel je ploeg van 5 tot 8 spelers en strijd mee voor de beker.';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "registration_label" varchar DEFAULT 'Schrijf je ploeg in' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "features_title" varchar DEFAULT 'Praktische Informatie';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "story_label" varchar DEFAULT 'Ons Verhaal';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "sponsors_title" varchar DEFAULT 'Met dank aan onze sponsors!';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "footer_text" varchar DEFAULT '© Website door';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "footer_link_label" varchar DEFAULT 'Lukas Olivier';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "footer_link_url" varchar DEFAULT 'https://www.lukasolivier.be';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "standings_title" varchar DEFAULT 'Tussenstand' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "disclaimer_text" varchar DEFAULT 'Let op: Dit schema kan nog wijzigen zolang de inschrijvingen open zijn.';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "schedule_title" varchar DEFAULT 'Planning';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "live_on_label" varchar DEFAULT 'Live updates aan' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "live_off_label" varchar DEFAULT 'Live updates uit' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "all_pools_label" varchar DEFAULT 'Alle' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "time_heading" varchar DEFAULT 'Tijd' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "pool_heading" varchar DEFAULT 'Pool' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "team1_heading" varchar DEFAULT 'Team 1' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "team2_heading" varchar DEFAULT 'Team 2' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "score_heading" varchar DEFAULT 'Score' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "field_heading" varchar DEFAULT 'Veld' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "points_suffix" varchar DEFAULT 'ptn' NOT NULL;
  ALTER TABLE "site" DROP CONSTRAINT IF EXISTS "site_share_image_id_media_id_fk";
  ALTER TABLE "site" ADD CONSTRAINT "site_share_image_id_media_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" DROP CONSTRAINT IF EXISTS "site_logo_id_media_id_fk";
  ALTER TABLE "site" ADD CONSTRAINT "site_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX IF NOT EXISTS "site_share_image_idx" ON "site" USING btree ("share_image_id");
  CREATE INDEX IF NOT EXISTS "site_logo_idx" ON "site" USING btree ("logo_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" DROP CONSTRAINT "site_share_image_id_media_id_fk";
  
  ALTER TABLE "site" DROP CONSTRAINT "site_logo_id_media_id_fk";
  
  DROP INDEX "site_share_image_idx";
  DROP INDEX "site_logo_idx";
  ALTER TABLE "site" DROP COLUMN "site_title";
  ALTER TABLE "site" DROP COLUMN "site_description";
  ALTER TABLE "site" DROP COLUMN "share_image_id";
  ALTER TABLE "site" DROP COLUMN "logo_id";
  ALTER TABLE "site" DROP COLUMN "nav_home";
  ALTER TABLE "site" DROP COLUMN "nav_info";
  ALTER TABLE "site" DROP COLUMN "nav_history";
  ALTER TABLE "site" DROP COLUMN "nav_standings";
  ALTER TABLE "site" DROP COLUMN "hero_title";
  ALTER TABLE "site" DROP COLUMN "organisation";
  ALTER TABLE "site" DROP COLUMN "hero_text";
  ALTER TABLE "site" DROP COLUMN "registration_label";
  ALTER TABLE "site" DROP COLUMN "features_title";
  ALTER TABLE "site" DROP COLUMN "story_label";
  ALTER TABLE "site" DROP COLUMN "sponsors_title";
  ALTER TABLE "site" DROP COLUMN "footer_text";
  ALTER TABLE "site" DROP COLUMN "footer_link_label";
  ALTER TABLE "site" DROP COLUMN "footer_link_url";
  ALTER TABLE "site" DROP COLUMN "standings_title";
  ALTER TABLE "site" DROP COLUMN "disclaimer_text";
  ALTER TABLE "site" DROP COLUMN "schedule_title";
  ALTER TABLE "site" DROP COLUMN "live_on_label";
  ALTER TABLE "site" DROP COLUMN "live_off_label";
  ALTER TABLE "site" DROP COLUMN "all_pools_label";
  ALTER TABLE "site" DROP COLUMN "time_heading";
  ALTER TABLE "site" DROP COLUMN "pool_heading";
  ALTER TABLE "site" DROP COLUMN "team1_heading";
  ALTER TABLE "site" DROP COLUMN "team2_heading";
  ALTER TABLE "site" DROP COLUMN "score_heading";
  ALTER TABLE "site" DROP COLUMN "field_heading";
  ALTER TABLE "site" DROP COLUMN "points_suffix";`)
}
