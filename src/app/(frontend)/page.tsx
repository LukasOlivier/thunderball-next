import { AiFillTrophy } from 'react-icons/ai'
import { BiFootball } from 'react-icons/bi'
import { IoBeerOutline } from 'react-icons/io5'
import Sponsors from './Sponsors'
import { getSite } from './data'

const icons = [BiFootball, AiFillTrophy, IoBeerOutline]

export default async function Home() {
  const site: any = await getSite()
  return (
    <main>
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 pt-16 text-center">
        <img src="/images/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <img src="/images/thunderball.webp" alt="" className="absolute inset-0 h-full w-full object-contain opacity-10" />
        <div className="relative">
          {site.date && <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-primary">{site.date}</span>}
          <h1 className="title mb-6 mt-4 text-4xl uppercase text-primary md:text-6xl">
            KSA Izegem<span className="title mt-2 block text-5xl md:text-7xl">Thunderball</span>
          </h1>
          {site.registrationLink && (
            <a href={site.registrationLink} target="_blank" className="inline-block rounded-lg bg-primary px-6 py-3 text-lg font-semibold text-secondary hover:text-white">Inschrijven</a>
          )}
        </div>
      </section>
      <section id="info" className="bg-secondary/20 px-4 py-24">
        <div className="mx-auto max-w-screen-xl">
          <h2 className="mb-6 text-3xl font-bold text-primary md:text-4xl">Praktische Informatie</h2>
          <div className="grid gap-8 text-center md:grid-cols-3">
            {site.features?.map((f: any, i: number) => {
              const Icon = icons[i % icons.length]
              return (
                <div key={f.id ?? i} className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-md">
                  <Icon className="mx-auto mb-4 text-5xl text-primary" />
                  <h3 className="mb-4 text-xl font-semibold text-primary">{f.title}</h3>
                  <p>{f.description}</p>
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
        <img src={site.storyImage?.url ?? '/images/about.webp'} alt={site.storyImage?.alt ?? 'Voetballende mensen'} className="w-full rounded-lg shadow-md md:w-1/3 md:rotate-1" />
      </section>
      <Sponsors />
    </main>
  )
}
