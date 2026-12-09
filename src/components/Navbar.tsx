import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { NAV_LINKS } from '../data/site'
import { scrollToId } from '../lib/order'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape and lock page scroll while it's open
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        solid ? 'border-b border-white/10 bg-ink/90 backdrop-blur-md' : 'border-b border-transparent bg-ink'
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" className="-ml-1 rounded-lg p-1" aria-label="Tapsy home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2.5 text-sm font-medium text-mute-dark transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#order"
            className="lift hidden min-h-11 items-center rounded-full bg-white px-5 text-sm font-bold text-ink shadow-[0_6px_20px_rgb(255_255_255/0.12)] sm:inline-flex"
          >
            Order now
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden">
          <ul className="container-x flex flex-col py-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center border-b border-white/10 font-display text-2xl font-bold tracking-tight"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-x pb-8">
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                window.setTimeout(() => scrollToId('order'), 50)
              }}
              className="lift flex min-h-14 w-full items-center justify-center rounded-full bg-white text-base font-bold text-ink"
            >
              Order now
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
