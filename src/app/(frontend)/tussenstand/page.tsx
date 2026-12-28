import type { Metadata } from 'next'
import Sponsors from '@/components/site/Sponsors'
import { pageMetadata } from '@/lib/metadata'
import { getSchedule, getSite } from '@/lib/queries'
import MyTeam from './MyTeam'
import Schedule from './Schedule'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMetadata(site, {
    path: '/tussenstand',
    title: site.standingsTitle,
    description: site.standingsDescription,
  })
}

export default async function Page() {
  const [site, schedule] = await Promise.all([getSite(), getSchedule()])
  return (
    <main className="min-h-screen bg-zinc-50 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Schedule {...schedule} labels={site} title={site.standingsTitle}>
          {site.showDisclaimer && site.disclaimerText && (
            <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-700">
              {site.disclaimerText}
            </p>
          )}
          <MyTeam {...schedule} labels={site} />
        </Schedule>
        <Sponsors />
      </div>
    </main>
  )
}
