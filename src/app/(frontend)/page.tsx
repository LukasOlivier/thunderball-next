import { IconRenderer } from 'payload-icon-picker/client'
import Image from 'next/image'
import Sponsors from './Sponsors'
import { getSite } from './data'

export default async function Home() {
  const site = await getSite()
  const storyImage =
    typeof site.storyImage === 'object' && site.storyImage ? site.storyImage : undefined
  return (
    <main>
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 pt-16 text-center">
        <Image src="/images/hero.webp" alt="" fill sizes="100vw" className="object-cover opacity-30" priority />
        <Image
          src="/images/thunderball.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-contain opacity-10"
        />
        <div className="relative">
          {site.date && (
            <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-primary">{site.date}</span>
          )}
          <h1 className="title mb-6 mt-4 text-4xl uppercase text-primary md:text-6xl">
            KSA Izegem<span className="title mt-2 block text-5xl md:text-7xl">Thunderball</span>
          </h1>
          {site.registrationLink && (
            <a
              href={site.registrationLink}
              target="_blank"
              className="inline-block rounded-lg bg-primary px-6 py-3 text-lg font-semibold text-secondary hover:text-white"
            >
              Inschrijven
            </a>
          )}
        </div>
      </section>
      <section id="info" className="bg-secondary/20 px-4 py-24">
        <div className="mx-auto max-w-screen-xl">
          <h2 className="mb-6 text-3xl font-bold text-primary md:text-4xl">Praktische Informatie</h2>
          <div className="grid gap-8 text-center md:grid-cols-3">
            {site.features?.map((feature, i) => {
              return (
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
              )
            })}
          </div>
        </div>
      </section>
      <section id="history" className="mx-auto flex max-w-screen-xl flex-col items-center gap-8 px-4 py-24 md:flex-row">
        <div className="md:w-2/3">
          <span className="text-sm font-medium uppercase tracking-wider">Ons Verhaal</span>
          <h2 className="mb-6 mt-4 text-3xl font-bold text-primary md:text-4xl">{site.storyTitle}</h2>
          <p className="whitespace-pre-line text-lg leading-relaxed">{site.story}</p>
        </div>
        <Image
          src={storyImage?.url ?? '/images/about.webp'}
          alt={storyImage?.alt ?? 'Voetballende mensen'}
          width={800}
          height={600}
          className="w-full rounded-lg shadow-md md:w-1/3 md:rotate-1"
        />
      </section>
      <Sponsors />
    </main>
  )
}
