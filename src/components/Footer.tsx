import { Mail } from 'lucide-react'
import { CONTACT, NAV_LINKS } from '../data/site'
import { FacebookIcon, InstagramIcon } from './icons'
import { Logo } from './Logo'

export function Footer() {
  const socials = [
    { href: CONTACT.instagramUrl, label: `Tapsy on Instagram (${CONTACT.instagramHandle})`, icon: <InstagramIcon size={20} /> },
    { href: CONTACT.facebookUrl, label: 'Tapsy on Facebook', icon: <FacebookIcon size={20} /> },
  ]
  return (
    <footer className="bg-ink pb-28 pt-16 md:pb-12">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <Logo size="lg" />
            <p className="mt-4 text-mute-dark">Isang tap lang, mutuals na kayo.</p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="lift inline-flex size-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-1 text-sm sm:grid-cols-3">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-mute-dark hover:text-white">
                {l.label}
              </a>
            ))}
            <a href="#order" className="inline-flex min-h-11 items-center text-mute-dark hover:text-white">
              Order
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-mute-dark sm:flex-row sm:items-center sm:justify-between">
          <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white">
            <Mail size={16} aria-hidden="true" /> {CONTACT.email}
          </a>
          <p>© 2026 Tapsy. Made with love in the Philippines.</p>
        </div>
      </div>
    </footer>
  )
}
