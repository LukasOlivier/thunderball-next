import type { Metadata } from 'next'
import Script from 'next/script'
import { Alegreya_Sans_SC, Inter } from 'next/font/google'
import Footer from '@/components/site/Footer'
import Header from '@/components/site/Header'
import { getSite } from '@/lib/queries'
import { SITE_URL } from '@/lib/site'
import './styles.css'

const alegreyaSans = Alegreya_Sans_SC({ weight: '800', subsets: ['latin'], variable: '--font-alegreya-sans-sc' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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

export default async function Layout({ children }: { children: React.ReactNode }) {
  const site = await getSite()
  return (
    <html lang="nl">
      <body className={`${alegreyaSans.variable} ${inter.variable}`}>
        <Header />
        {children}
        <Footer instagramUrl={site.instagramUrl} facebookUrl={site.facebookUrl} />
        <Script src="https://umami.lukasolivier.be/script.js" data-website-id="f8c09701-b2aa-48a8-b0fb-0b4d0f6bc854" />
      </body>
    </html>
  )
}
