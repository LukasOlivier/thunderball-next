import Image from 'next/image'
import { getSite, getSponsors } from '@/lib/queries'
import { populated } from '@/lib/relations'

/** A URL typed without a protocol would otherwise link to a page on this site. */
const externalUrl = (url: string) => (/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`)

export default async function Sponsors() {
  const [{ sponsorsTitle }, sponsors] = await Promise.all([getSite(), getSponsors()])
  if (sponsors.length === 0) return null

  return (
    <section className="w-full px-4 py-24">
      <div className="mx-auto max-w-screen-xl">
        {sponsorsTitle && <h2 className="mb-6 text-3xl font-bold text-primary md:text-4xl">{sponsorsTitle}</h2>}
        {/* The tiles grow to share the full width, also in an incomplete last row. */}
        <ul className="flex flex-wrap gap-4 sm:gap-6">
          {sponsors.map((sponsor) => {
            const logo = populated(sponsor.logo)
            return (
              <li key={sponsor.id} className="flex-1 basis-[40%] sm:basis-56">
                <a
                  href={externalUrl(sponsor.url)}
                  target="_blank"
                  // No noreferrer: sponsors can then see in their statistics that visitors come from this site.
                  rel="sponsored noopener"
                  title={sponsor.name}
                  className="group flex h-32 items-center justify-center rounded-xl bg-white p-4 shadow-md transition duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none sm:h-40 sm:p-6"
                >
                  {logo?.url ? (
                    <span className="relative block h-full w-full">
                      <Image
                        src={logo.url}
                        alt={sponsor.name}
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                        className="object-contain transition duration-200 group-hover:scale-105 motion-reduce:transform-none"
                      />
                    </span>
                  ) : (
                    <span className="text-center font-semibold text-primary">{sponsor.name}</span>
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
