import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import { AiFillFacebook, AiFillInstagram } from 'react-icons/ai'
import { getSite } from './data'
import './styles.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL('https://thunderball.ksaizegem.be'),
  title: { default: 'Thunderball - KSA Izegem', template: '%s | Thunderball - KSA Izegem' },
  description: 'Thunderball is een jaarlijks evenement georganiseerd door KSA Izegem.',
  openGraph: { images: '/images/hero.webp' },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
}

const links = [['/', 'Home'], ['/#info', 'Praktisch'], ['/#history', 'Geschiedenis'], ['/tussenstand', 'Tussenstand']]

export default async function Layout({ children }: { children: React.ReactNode }) {
  const site: any = await getSite()
  return (
    <html lang="nl">
      <body>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya+Sans+SC:wght@800&family=Inter:wght@400..700&display=swap" />
        <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center bg-primary/90 px-4 backdrop-blur-sm md:px-12">
          <Link href="/"><img src="/images/thunderball.webp" alt="Thunderball" className="hidden h-16 w-16 md:block" /></Link>
          <nav className="flex w-full justify-around gap-4 text-sm text-secondary md:justify-end md:gap-8 md:text-lg">
            {links.map(([href, label]) => <Link key={href} href={href} className="hover:underline">{label}</Link>)}
          </nav>
        </header>
        {children}
        <footer className="bg-primary px-4 py-8 text-secondary">
          <div className="mx-auto flex max-w-screen-xl items-center justify-between">
            <p className="text-sm">© Website door <a href="https://www.lukasolivier.be" className="underline">Lukas Olivier</a></p>
            <div className="flex gap-6 text-4xl">
              {site.instagramUrl && <a href={site.instagramUrl} aria-label="Instagram"><AiFillInstagram /></a>}
              {site.facebookUrl && <a href={site.facebookUrl} aria-label="Facebook"><AiFillFacebook /></a>}
            </div>
          </div>
        </footer>
        <Script src="https://umami.lukasolivier.be/script.js" data-website-id="f8c09701-b2aa-48a8-b0fb-0b4d0f6bc854" />
      </body>
    </html>
  )
}
