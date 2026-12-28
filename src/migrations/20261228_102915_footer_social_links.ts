import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { defaultSocialIcons } from '../lib/default-social-icons'

// `next dev` may already have added the table and columns, because Payload pushes the schema there.

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "site_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" jsonb NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "footer_description" varchar DEFAULT 'Thunderball is een jaarlijks evenement georganiseerd door KSA Izegem.';
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "footer_menu_title" varchar DEFAULT 'Menu' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "footer_location_title" varchar DEFAULT 'Waar en wanneer' NOT NULL;
  ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "footer_social_title" varchar DEFAULT 'Volg ons' NOT NULL;
  ALTER TABLE "site_social_links" DROP CONSTRAINT IF EXISTS "site_social_links_parent_id_fk";
  ALTER TABLE "site_social_links" ADD CONSTRAINT "site_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX IF NOT EXISTS "site_social_links_order_idx" ON "site_social_links" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "site_social_links_parent_id_idx" ON "site_social_links" USING btree ("_parent_id");`)

  // Carry the old Instagram and Facebook links over, unless links were already added by hand.
  const instagram = JSON.stringify(defaultSocialIcons.instagram)
  const facebook = JSON.stringify(defaultSocialIcons.facebook)
  await db.execute(sql`
   INSERT INTO "site_social_links" ("_order", "_parent_id", "id", "icon", "label", "url")
  SELECT old."order", "site"."id", gen_random_uuid()::text, old."icon", old."label", old."url"
  FROM "site"
  CROSS JOIN LATERAL (VALUES
    (1, ${instagram}::jsonb, 'Instagram', "site"."instagram_url"),
    (2, ${facebook}::jsonb, 'Facebook', "site"."facebook_url")
  ) AS old("order", "icon", "label", "url")
  WHERE old."url" <> ''
    AND NOT EXISTS (SELECT 1 FROM "site_social_links" WHERE "_parent_id" = "site"."id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_social_links" CASCADE;
  ALTER TABLE "site" DROP COLUMN "footer_description";
  ALTER TABLE "site" DROP COLUMN "footer_menu_title";
  ALTER TABLE "site" DROP COLUMN "footer_location_title";
  ALTER TABLE "site" DROP COLUMN "footer_social_title";`)
}
