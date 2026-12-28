import type { Metadata } from 'next'
import type { Site } from '@/payload-types'
import { populated } from './relations'

type Page = {
  path: string
  /** Leave out for the home page, which uses the title of the website. */
  title?: string
  description?: string | null
}

function shareImage(site: Site) {
  const image = [site.shareImage, site.heroImage].map((relation) => populated(relation)).find((media) => media?.url)
  if (!image?.url) {
    return { url: '/images/share.jpg', width: 1200, height: 630, alt: site.siteTitle }
  }
  return {
    url: image.url,
    width: image.width ?? undefined,
    height: image.height ?? undefined,
    alt: image.alt,
  }
}

/**
 * Everything that differs per page. Next.js does not deep merge `openGraph` and `twitter`
 * between a layout and a page, so each page has to set them completely.
 */
export function pageMetadata(site: Site, { path, title, description }: Page): Metadata {
  const fullTitle = title ? `${title} | ${site.siteTitle}` : site.siteTitle
  const summary = description || site.siteDescription || undefined
  const images = [shareImage(site)]
  return {
    ...(title && { title }),
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'nl_BE',
      siteName: site.heroTitle,
      url: path,
      title: fullTitle,
      description: summary,
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: summary, images },
  }
}
