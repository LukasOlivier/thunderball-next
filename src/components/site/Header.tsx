import Image from 'next/image'
import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/#info', label: 'Praktisch' },
  { href: '/#history', label: 'Geschiedenis' },
  { href: '/tussenstand', label: 'Tussenstand' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center bg-primary/90 px-4 backdrop-blur-sm md:px-12">
      <Link href="/">
        <Image
          src="/images/thunderball.webp"
          alt="Thunderball"
          width={64}
          height={64}
          className="hidden h-16 w-16 md:block"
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
