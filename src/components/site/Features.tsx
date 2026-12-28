import { IconRenderer } from 'payload-icon-picker/client'
import type { Site } from '@/payload-types'

export default function Features({ featuresTitle, features }: Pick<Site, 'featuresTitle' | 'features'>) {
  return (
    <section id="info" className="bg-secondary/20 px-4 py-24">
      <div className="mx-auto max-w-screen-xl">
        {featuresTitle && <h2 className="mb-6 text-3xl font-bold text-primary md:text-4xl">{featuresTitle}</h2>}
        <div className="grid gap-8 text-center md:grid-cols-3">
          {features?.map((feature, i) => (
            <div
              key={feature.id ?? i}
              className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-md"
            >
              <IconRenderer
                className="mx-auto mb-4 text-primary"
                color="currentColor"
                size={48}
                svgString={feature.icon?.svg}
              />
              <h3 className="mb-4 text-xl font-semibold text-primary">{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
