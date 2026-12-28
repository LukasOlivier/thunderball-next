import Features from '@/components/site/Features'
import Hero from '@/components/site/Hero'
import Sponsors from '@/components/site/Sponsors'
import Story from '@/components/site/Story'
import { getSite } from '@/lib/queries'

export default async function Home() {
  const site = await getSite()
  return (
    <main>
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
