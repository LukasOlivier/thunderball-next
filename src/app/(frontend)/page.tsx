import Features from '@/components/site/Features'
import Hero from '@/components/site/Hero'
import Sponsors from '@/components/site/Sponsors'
import Story from '@/components/site/Story'
import { getSite } from '@/lib/queries'

export default async function Home() {
  const site = await getSite()
  return (
    <main>
      <Hero heroImage={site.heroImage} date={site.date} registrationLink={site.registrationLink} />
      <Features features={site.features} />
      <Story storyTitle={site.storyTitle} story={site.story} storyImage={site.storyImage} />
      <Sponsors />
    </main>
  )
}
