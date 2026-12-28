import { AiFillFacebook, AiFillInstagram } from 'react-icons/ai'
import type { Site } from '@/payload-types'

export default function Footer({ instagramUrl, facebookUrl }: Pick<Site, 'instagramUrl' | 'facebookUrl'>) {
  return (
    <footer className="bg-primary px-4 py-8 text-secondary">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between">
        <p className="text-sm">
          © Website door{' '}
          <a href="https://www.lukasolivier.be" className="underline">
            Lukas Olivier
          </a>
        </p>
        <div className="flex gap-6 text-4xl">
          {instagramUrl && (
            <a href={instagramUrl} aria-label="Instagram">
              <AiFillInstagram />
            </a>
          )}
          {facebookUrl && (
            <a href={facebookUrl} aria-label="Facebook">
              <AiFillFacebook />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
