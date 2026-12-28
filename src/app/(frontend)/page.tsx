import { IconRenderer } from 'payload-icon-picker/client'
import Image from 'next/image'
import Sponsors from './Sponsors'
import { getSite } from './data'

export default async function Home() {
  const site = await getSite()
  const heroImage = typeof site.heroImage === 'object' && site.heroImage ? site.heroImage : undefined
  const storyImage = typeof site.storyImage === 'object' && site.storyImage ? site.storyImage : undefined
  return (
    <main>
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#1d2038] pt-16">
        <Image src={heroImage?.url ?? '/images/hero.webp'} alt="" fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1d2038]/95 via-[#1d2038]/75 to-[#1d2038]/40 md:to-[#1d2038]/15" />
        <div className="relative flex w-full flex-col items-start gap-6 px-4 py-16 text-secondary md:px-14">
          <span className="text-sm font-bold uppercase tracking-widest">
            {site.date ? `${site.date} · ` : ''}KSA Izegem
          </span>
          <h1 className="title text-5xl leading-none sm:text-8xl">Thunderball</h1>
          <p>Verzamel je ploeg van 5 tot 8 spelers en strijd mee voor de beker.</p>
          {site.registrationLink && (
            <a
              href={site.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-secondary px-8 py-4 text-lg font-bold text-primary transition hover:bg-white"
            >
              Schrijf je ploeg in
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
