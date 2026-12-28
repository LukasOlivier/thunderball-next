import Image from 'next/image'
import Link from 'next/link'
import { populated } from '@/lib/relations'
import type { Site } from '@/payload-types'

export default function Header({ site }: { site: Site }) {
  const links = [
    { href: '/', label: site.navHome },
    { href: '/#info', label: site.navInfo },
    { href: '/#history', label: site.navHistory },
    { href: '/tussenstand', label: site.navStandings },
  ]
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center bg-primary/90 px-4 backdrop-blur-sm md:px-12">
      <Link href="/">
        <Image
          src={populated(site.logo)?.url ?? '/images/thunderball.webp'}
          alt={site.heroTitle}
          width={64}
          height={64}
          className="hidden h-16 w-16 object-contain md:block"
        />
      </Link>
      <nav className="flex w-full justify-around gap-4 text-sm text-secondary md:justify-end md:gap-8 md:text-lg">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className="hover:underline">
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
