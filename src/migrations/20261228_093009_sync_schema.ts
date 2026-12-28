import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Databases that were used with `next dev` may already have these changes, because Payload pushes the schema there.
  const { rows } = await db.execute(sql`
    SELECT
      to_regclass('public.play_fields') IS NOT NULL AS "hasPlayFields",
      EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'site' AND column_name = 'hero_image_id'
      ) AS "hasHeroImage"
  `)
  const { hasPlayFields, hasHeroImage } = rows[0]

  if (!hasPlayFields) {
    await db.execute(sql`
      ALTER TABLE "playFields" RENAME TO "play_fields";
      ALTER TABLE "payload_locked_documents_rels" RENAME COLUMN "PlayFields_id" TO "play_fields_id";
      ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_PlayFields_fk";
      DROP INDEX "PlayFields_name_idx";
      DROP INDEX "PlayFields_updated_at_idx";
      DROP INDEX "PlayFields_created_at_idx";
      DROP INDEX "payload_locked_documents_rels_PlayFields_id_idx";
      ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_play_fields_fk" FOREIGN KEY ("play_fields_id") REFERENCES "public"."play_fields"("id") ON DELETE cascade ON UPDATE no action;
      CREATE UNIQUE INDEX "play_fields_name_idx" ON "play_fields" USING btree ("name");
      CREATE INDEX "play_fields_updated_at_idx" ON "play_fields" USING btree ("updated_at");
      CREATE INDEX "play_fields_created_at_idx" ON "play_fields" USING btree ("created_at");
      CREATE INDEX "payload_locked_documents_rels_play_fields_id_idx" ON "payload_locked_documents_rels" USING btree ("play_fields_id");
    `)
  }

  if (!hasHeroImage) {
    await db.execute(sql`
      ALTER TABLE "site" ADD COLUMN "hero_image_id" integer;
      ALTER TABLE "site" ADD CONSTRAINT "site_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
      CREATE INDEX "site_hero_image_idx" ON "site" USING btree ("hero_image_id");
    `)
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "play_fields" RENAME TO "playFields";
  ALTER TABLE "payload_locked_documents_rels" RENAME COLUMN "play_fields_id" TO "PlayFields_id";
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_play_fields_fk";
  
  ALTER TABLE "site" DROP CONSTRAINT "site_hero_image_id_media_id_fk";
  
  DROP INDEX "play_fields_name_idx";
  DROP INDEX "play_fields_updated_at_idx";
  DROP INDEX "play_fields_created_at_idx";
  DROP INDEX "payload_locked_documents_rels_play_fields_id_idx";
  DROP INDEX "site_hero_image_idx";
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_PlayFields_fk" FOREIGN KEY ("PlayFields_id") REFERENCES "public"."playFields"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "PlayFields_name_idx" ON "playFields" USING btree ("name");
  CREATE INDEX "PlayFields_updated_at_idx" ON "playFields" USING btree ("updated_at");
  CREATE INDEX "PlayFields_created_at_idx" ON "playFields" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_PlayFields_id_idx" ON "payload_locked_documents_rels" USING btree ("PlayFields_id");
  ALTER TABLE "site" DROP COLUMN "hero_image_id";`)
}
