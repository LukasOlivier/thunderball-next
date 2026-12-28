import type { Site } from '@/payload-types'

/** The main menu, shared by the header and the footer. */
export function navigationLinks(site: Site) {
  return [
    { href: '/', label: site.navHome },
    { href: '/#info', label: site.navInfo },
    { href: '/#history', label: site.navHistory },
    { href: '/tussenstand', label: site.navStandings },
  ]
}
