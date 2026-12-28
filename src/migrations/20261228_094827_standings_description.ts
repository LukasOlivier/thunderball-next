import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// `next dev` may already have added the column, because Payload pushes the schema there.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" ADD COLUMN IF NOT EXISTS "standings_description" varchar DEFAULT 'Bekijk het wedstrijdschema, de uitslagen en de tussenstand van Thunderball, het evenement van KSA Izegem.';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" DROP COLUMN "standings_description";`)
}
