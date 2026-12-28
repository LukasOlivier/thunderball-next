import Image from 'next/image'
import { getSite, getSponsors } from '@/lib/queries'
import { populated } from '@/lib/relations'

export default async function Sponsors() {
  const [{ sponsorsTitle }, sponsors] = await Promise.all([getSite(), getSponsors()])
  return (
    <section className="mx-auto w-full max-w-screen-xl px-4 py-24">
      {sponsorsTitle && <h2 className="mb-6 text-3xl font-bold text-primary md:text-4xl">{sponsorsTitle}</h2>}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {sponsors.map((sponsor) => {
          const logo = populated(sponsor.logo)
          return (
            <a
              key={sponsor.id}
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center"
            >
              {logo?.url && (
                <Image
                  src={logo.url}
                  alt={sponsor.name}
                  width={320}
                  height={128}
                  className="max-h-24 object-contain sm:max-h-32"
                />
              )}
            </a>
          )
        })}
      </div>
    </section>
  )
}
