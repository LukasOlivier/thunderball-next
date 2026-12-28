import type { Metadata } from 'next'
import Script from 'next/script'
import { Alegreya_Sans_SC, Inter } from 'next/font/google'
import Footer from '@/components/site/Footer'
import Header from '@/components/site/Header'
import { getSite } from '@/lib/queries'
import { populated } from '@/lib/relations'
import { SITE_URL } from '@/lib/site'
import './styles.css'

const alegreyaSans = Alegreya_Sans_SC({ weight: '800', subsets: ['latin'], variable: '--font-alegreya-sans-sc' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  const shareImage = populated(site.shareImage)?.url ?? populated(site.heroImage)?.url ?? '/images/hero.webp'
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: site.siteTitle,
      template: `%s | ${site.siteTitle}`,
    },
    description: site.siteDescription,
    openGraph: { images: shareImage },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
  }
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const site = await getSite()
  return (
    <html lang="nl">
      <body className={`${alegreyaSans.variable} ${inter.variable}`}>
        <Header site={site} />
        {children}
        <Footer site={site} />
        <Script src="https://umami.lukasolivier.be/script.js" data-website-id="f8c09701-b2aa-48a8-b0fb-0b4d0f6bc854" />
      </body>
    </html>
  )
}
