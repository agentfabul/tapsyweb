import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Card3D } from './Card3D'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToId } from '../lib/order'

const CARDS = [
  {
    id: 'ig',
    label: 'Instagram',
    front: '/assets/personal-ig-front.webp',
    back: '/assets/personal-ig-back.webp',
    frontAlt: 'Front of a Tapsy Instagram card: profile photo, @handle and a QR code in the Instagram gradient',
    backAlt: 'Back of the Tapsy Instagram card: "Tap your phone to follow me" with the NFC tap spot',
    delay: 0,
  },
  {
    id: 'fb',
    label: 'Facebook',
    front: '/assets/personal-fb-front.webp',
    back: '/assets/personal-fb-back.webp',
    frontAlt: 'Front of a Tapsy Facebook card: profile photo, name and a QR code in Facebook blue',
    backAlt: 'Back of the Tapsy Facebook card: "Tap your phone to add me" with the NFC tap spot',
    delay: -2,
  },
] as const

function HeroCards() {
  const wide = useMediaQuery('(min-width: 640px)')
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, threshold: 0 })
  const [tab, setTab] = useState(0)
  const reduced = useReducedMotion()

  return (
    <div ref={ref} className="flex flex-col items-center">
      {wide ? (
        <div className="flex items-start justify-center gap-10 lg:gap-14 xl:gap-20">
          {CARDS.map((c, i) => (
            <Card3D key={c.id} {...c} active={inView} priority className={i === 1 ? 'lg:mt-10' : ''} />
          ))}
        </div>
      ) : (
        <>
          <div role="tablist" aria-label="Card type" className="mb-6 inline-flex rounded-full bg-white/10 p-1">
            {CARDS.map((c, i) => (
              <button
                key={c.id}
                role="tab"
                type="button"
                id={`hero-tab-${c.id}`}
                aria-selected={tab === i}
                aria-controls="hero-card-panel"
                onClick={() => setTab(i)}
                className={`min-h-11 rounded-full px-5 text-sm font-bold transition-colors ${
                  tab === i ? 'bg-white text-ink' : 'text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div id="hero-card-panel" role="tabpanel" aria-labelledby={`hero-tab-${CARDS[tab].id}`}>
            <Card3D key={CARDS[tab].id} {...CARDS[tab]} delay={0} active={inView} priority />
          </div>
        </>
      )}
      <p className="mt-3 text-xs font-medium text-mute-dark">{reduced ? 'Use Flip to see the back' : wide ? 'Tap a card to pause · drag to turn' : 'Tap the card to pause'}</p>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink">
      {/* soft glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(600px 480px at 78% 45%, rgb(247 49 123 / 0.16), rgb(253 89 73 / 0.06) 50%, transparent 75%)' }}
      />
      <div className="container-x relative grid min-h-[calc(100svh-6.25rem)] items-center gap-12 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-16">
        <div className="text-center lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-mute-dark">
            <span className="size-1.5 rounded-full bg-[#7CF2A8]" aria-hidden="true" />
            NFC cards + websites · Made in the Philippines
          </p>
          <h1
            id="hero-title"
            className="font-display text-[2.75rem] font-bold leading-[0.98] tracking-[-0.045em] sm:text-6xl xl:text-7xl"
          >
            Your socials, <span className="text-pink">one tap</span> away.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-mute-dark sm:text-lg lg:mx-0">
            Custom NFC cards and websites. Friends tap their phone on your card and land on your Instagram, Facebook or
            your own website. No app needed.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToId('order')}
              className="lift ig-gradient inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 text-base font-bold text-ink shadow-[0_10px_30px_rgb(247_49_123/0.35)]"
            >
              Order your card <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId('websites')}
              className="lift inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 text-base font-bold text-white hover:bg-white/10"
            >
              See our websites
            </button>
          </div>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-mute-dark lg:justify-start">
            {['Works on iPhone & Android', 'No app needed', 'Printed on real PVC'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-[#7CF2A8]" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroCards />
      </div>
    </section>
  )
}
