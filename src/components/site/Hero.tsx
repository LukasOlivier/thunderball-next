import Image from 'next/image'
import { Fragment } from 'react'
import Link from 'next/link'
import Bolt from '@/components/site/Bolt'
import { hasStarted } from '@/lib/event'
import { populated } from '@/lib/relations'
import type { Site } from '@/payload-types'

export default function Hero({ site }: { site: Site }) {
  const { heroImage, date, organisation, heroTitle, heroText, registrationLink, registrationLabel } = site
  const buttonClass =
    'inline-block rounded-lg bg-secondary px-8 py-4 text-lg font-bold text-primary transition hover:bg-white'
  const eyebrow = [date, organisation].filter(Boolean)
  return (
    <section className="on-dark relative flex min-h-[90vh] items-center overflow-hidden bg-[#1d2038] pt-16">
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
        {eyebrow.length > 0 && (
          <span className="text-sm font-bold uppercase tracking-widest">
            {eyebrow.map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <Bolt className="mx-2 inline-block h-3.5 w-3.5 align-[-0.125em]" />}
                {part}
              </Fragment>
            ))}
          </span>
        )}
        <h1 className="title text-5xl leading-none sm:text-8xl">{heroTitle}</h1>
        {heroText && <p className="whitespace-pre-line">{heroText}</p>}
        {hasStarted(site.eventStart) ? (
          <Link href="/tussenstand" className={buttonClass}>
            {site.standingsButtonLabel}
          </Link>
        ) : (
          registrationLink && (
            <a href={registrationLink} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              {registrationLabel}
            </a>
          )
        )}
      </div>
    </section>
  )
}
