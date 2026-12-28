import Image from 'next/image'
import Link from 'next/link'
import { IconRenderer } from 'payload-icon-picker/client'
import Bolt from '@/components/site/Bolt'
import { navigationLinks } from '@/lib/navigation'
import { populated } from '@/lib/relations'
import type { Site } from '@/payload-types'

const headingClass = 'mb-4 text-sm font-semibold uppercase tracking-wider'

export default function Footer({ site }: { site: Site }) {
  const { footerText, footerLinkLabel, footerLinkUrl, socialLinks } = site
  const address = [
    site.locationName,
    site.locationStreet,
    [site.locationPostalCode, site.locationCity].filter(Boolean).join(' '),
  ].filter(Boolean)

  return (
    <footer className="bg-primary px-4 pb-8 pt-16 text-secondary">
      <div className="mx-auto max-w-screen-xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={populated(site.logo)?.url ?? '/images/thunderball.webp'}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
              <p className="title text-2xl">{site.heroTitle}</p>
            </div>
            {site.footerDescription && (
              <p className="mt-4 max-w-sm text-sm leading-relaxed">{site.footerDescription}</p>
            )}
          </div>

          <nav aria-label={site.footerMenuTitle}>
            <h2 className={headingClass}>{site.footerMenuTitle}</h2>
            <ul className="space-y-2 text-sm">
              {navigationLinks(site).map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {(site.date || address.length > 0) && (
            <div>
              <h2 className={headingClass}>{site.footerLocationTitle}</h2>
              <div className="space-y-2 text-sm">
                {site.date && <p>{site.date}</p>}
                {address.length > 0 && (
                  <address className="not-italic leading-relaxed">
                    {address.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                )}
              </div>
            </div>
          )}

          {socialLinks && socialLinks.length > 0 && (
            <div>
              <h2 className={headingClass}>{site.footerSocialTitle}</h2>
              <ul className="flex flex-wrap gap-3">
                {socialLinks.map((link, i) => (
                  <li key={link.id ?? i}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      title={link.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary/30 transition hover:bg-secondary hover:text-primary"
                    >
                      <IconRenderer color="currentColor" size={20} svgString={link.icon?.svg} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div aria-hidden className="mt-12 flex items-center gap-3">
          <span className="h-px flex-1 bg-secondary/20" />
          <Bolt className="h-4 w-4 text-secondary/40" />
          <span className="h-px flex-1 bg-secondary/20" />
        </div>

        <div className="mt-4 flex flex-col gap-2 text-xs sm:flex-row sm:justify-between">
          <p>
            {footerText}{' '}
            {footerLinkLabel && footerLinkUrl && (
              <a href={footerLinkUrl} className="underline hover:text-white">
                {footerLinkLabel}
              </a>
            )}
          </p>
          <p>
            {site.organisation} {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
