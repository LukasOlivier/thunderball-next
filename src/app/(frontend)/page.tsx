import type { Metadata } from 'next'
import Features from '@/components/site/Features'
import Hero from '@/components/site/Hero'
import Sponsors from '@/components/site/Sponsors'
import Story from '@/components/site/Story'
import { pageMetadata } from '@/lib/metadata'
import { getSite } from '@/lib/queries'
import { SITE_URL } from '@/lib/site'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await getSite(), { path: '/' })
}

export default async function Home() {
  const site = await getSite()
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.heroTitle,
    alternateName: site.siteTitle,
    url: SITE_URL,
    description: site.siteDescription || undefined,
    inLanguage: 'nl-BE',
    publisher: site.organisation ? { '@type': 'Organization', name: site.organisation } : undefined,
  }
  return (
    <main>
      <script
        type="application/ld+json"
        // Escaped so that CMS text cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <Hero site={site} />
      <Features featuresTitle={site.featuresTitle} features={site.features} />
      <Story
        storyLabel={site.storyLabel}
        storyTitle={site.storyTitle}
        story={site.story}
        storyImage={site.storyImage}
      />
      <Sponsors />
    </main>
  )
}
