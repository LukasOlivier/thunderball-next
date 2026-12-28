import type { Metadata } from 'next'
import Sponsors from '@/components/site/Sponsors'
import { getSchedule, getSite } from '@/lib/queries'
import Schedule from './Schedule'

export const metadata: Metadata = { title: 'Tussenstand' }

export default async function Page() {
  const [site, schedule] = await Promise.all([getSite(), getSchedule()])
  return (
    <main className="min-h-screen bg-zinc-50 py-24">
      <div className="mx-auto max-w-6xl px-4">
        {site.showDisclaimer && (
          <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-700">
            Let op: Dit schema kan nog wijzigen zolang de inschrijvingen open zijn.
          </p>
        )}
        <Schedule {...schedule} />
        <Sponsors />
      </div>
    </main>
  )
}
