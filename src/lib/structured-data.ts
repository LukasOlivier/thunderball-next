import type { Site } from '@/payload-types'
import { populated } from './relations'
import { SITE_URL } from './site'

/** The schema.org description of the website and, once its date and place are known, of the event. */
export function structuredData(site: Site) {
  const description = site.siteDescription || undefined
  const organizer = site.organisation ? { '@type': 'Organization', name: site.organisation } : undefined
  const website = {
    '@type': 'WebSite',
    name: site.heroTitle,
    alternateName: site.siteTitle,
    url: SITE_URL,
    description,
    inLanguage: 'nl-BE',
    publisher: organizer,
  }

  // Search engines require both a start date and a location for an event.
  const { eventStart, locationName, locationStreet, locationPostalCode, locationCity } = site
  if (!eventStart || !locationName || !locationCity) {
    return { '@context': 'https://schema.org', '@graph': [website] }
  }

  const image = populated(site.shareImage)?.url ?? populated(site.heroImage)?.url ?? '/images/share.jpg'
  const event = {
    '@type': 'SportsEvent',
    name: site.heroTitle,
    description,
    url: SITE_URL,
    image: new URL(image, SITE_URL).href,
    startDate: eventStart,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: locationName,
      address: {
        '@type': 'PostalAddress',
        streetAddress: locationStreet || undefined,
        postalCode: locationPostalCode || undefined,
        addressLocality: locationCity,
        addressCountry: 'BE',
      },
    },
    organizer: organizer && { ...organizer, url: SITE_URL },
  }
  return { '@context': 'https://schema.org', '@graph': [website, event] }
}
