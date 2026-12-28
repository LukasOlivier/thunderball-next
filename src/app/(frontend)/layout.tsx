import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { Alegreya_Sans_SC, Inter } from 'next/font/google'
import { AiFillFacebook, AiFillInstagram } from 'react-icons/ai'
import { getSite } from './data'
import './styles.css'

const alegreyaSans = Alegreya_Sans_SC({ weight: '800', subsets: ['latin'], variable: '--font-alegreya-sans-sc' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL('https://thunderball.ksaizegem.be'),
  title: {
    default: 'Thunderball - KSA Izegem',
    template: '%s | Thunderball - KSA Izegem',
  },
  description: 'Thunderball is een jaarlijks evenement georganiseerd door KSA Izegem.',
  openGraph: { images: '/images/hero.webp' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

const links = [
  ['/', 'Home'],
  ['/#info', 'Praktisch'],
  ['/#history', 'Geschiedenis'],
  ['/tussenstand', 'Tussenstand'],
]

export default async function Layout({ children }: { children: React.ReactNode }) {
  const site = await getSite()
  return (
    <html lang="nl">
      <body className={`${alegreyaSans.variable} ${inter.variable}`}>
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
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="hover:underline">
                {label}
              </Link>
            ))}
          </nav>
        </header>
        {children}
        <footer className="bg-primary px-4 py-8 text-secondary">
          <div className="mx-auto flex max-w-screen-xl items-center justify-between">
            <p className="text-sm">
              © Website door{' '}
              <a href="https://www.lukasolivier.be" className="underline">
                Lukas Olivier
              </a>
            </p>
            <div className="flex gap-6 text-4xl">
              {site.instagramUrl && (
                <a href={site.instagramUrl} aria-label="Instagram">
                  <AiFillInstagram />
                </a>
              )}
              {site.facebookUrl && (
                <a href={site.facebookUrl} aria-label="Facebook">
                  <AiFillFacebook />
                </a>
              )}
            </div>
          </div>
        </footer>
        <Script src="https://umami.lukasolivier.be/script.js" data-website-id="f8c09701-b2aa-48a8-b0fb-0b4d0f6bc854" />
      </body>
    </html>
  )
}
