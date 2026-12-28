import Image from 'next/image'
import { populated } from '@/lib/relations'
import type { Site } from '@/payload-types'

type Props = Pick<Site, 'storyLabel' | 'storyTitle' | 'story' | 'storyImage'>

export default function Story({ storyLabel, storyTitle, story, storyImage }: Props) {
  const image = populated(storyImage)
  return (
    <section id="history" className="px-4 py-24">
      <div className="mx-auto flex max-w-screen-xl flex-col items-center gap-8 md:flex-row">
        <div className="md:w-2/3">
          {storyLabel && <span className="text-sm font-medium uppercase tracking-wider">{storyLabel}</span>}
          <h2 className="mb-6 mt-4 text-3xl font-bold text-primary md:text-4xl">{storyTitle}</h2>
          <p className="whitespace-pre-line text-lg leading-relaxed">{story}</p>
        </div>
        <Image
          src={image?.url ?? '/images/about.webp'}
          alt={image?.alt ?? 'Voetballende mensen'}
          width={800}
          height={600}
          className="w-full rounded-lg shadow-md md:w-1/3 md:rotate-1"
        />
      </div>
    </section>
  )
}
