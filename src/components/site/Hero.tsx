import Image from 'next/image'
import { populated } from '@/lib/relations'
import type { Site } from '@/payload-types'

type Props = Pick<Site, 'heroImage' | 'date' | 'registrationLink'>

export default function Hero({ heroImage, date, registrationLink }: Props) {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#1d2038] pt-16">
      <Image
        src={populated(heroImage)?.url ?? '/images/hero.webp'}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1d2038]/95 via-[#1d2038]/75 to-[#1d2038]/40 md:to-[#1d2038]/15" />
      <div className="relative flex w-full flex-col items-start gap-6 px-4 py-16 text-secondary md:px-14">
        <span className="text-sm font-bold uppercase tracking-widest">{date ? `${date} · ` : ''}KSA Izegem</span>
        <h1 className="title text-5xl leading-none sm:text-8xl">Thunderball</h1>
        <p>Verzamel je ploeg van 5 tot 8 spelers en strijd mee voor de beker.</p>
        {registrationLink && (
          <a
            href={registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-secondary px-8 py-4 text-lg font-bold text-primary transition hover:bg-white"
          >
            Schrijf je ploeg in
          </a>
        )}
      </div>
    </section>
  )
}
