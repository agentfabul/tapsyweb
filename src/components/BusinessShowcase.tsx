import { ArrowRight, Check } from 'lucide-react'
import { Card3D } from './Card3D'
import { Reveal } from './Reveal'
import { formatPrice, nfcPlans } from '../data/pricing'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useOrder, scrollToId } from '../lib/order'

const POINTS = ['Your logo and brand colors', 'NFC + QR on every card', 'Opens your page, menu or website', 'Re-programmable anytime']

/** "For business" block: our own Tapsy card spinning in 3D. */
export function BusinessShowcase() {
  const { startOrder } = useOrder()
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, threshold: 0 })
  const reduced = useReducedMotion()
  const finePointer = useMediaQuery('(pointer: fine)')
  const pro = nfcPlans.find((p) => p.id === 'pro')

  return (
    <section aria-labelledby="business-title" className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(560px 420px at 75% 55%, rgb(247 49 123 / 0.14), transparent 70%)' }}
      />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <Reveal className="text-center lg:text-left">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-pink">For business</p>
          <h2
            id="business-title"
            className="font-display text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl"
          >
            Hand out a card that <span className="text-pink">opens your page</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-mute-dark sm:text-lg lg:mx-0">
            This is our own Tapsy card. Yours gets your logo, colors and links.
          </p>
          <ul className="mx-auto mt-6 grid max-w-md gap-2.5 text-left lg:mx-0">
            {POINTS.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[15px] sm:text-base">
                <Check size={18} className="mt-0.5 shrink-0 text-[#7CF2A8]" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          {pro && (
            <p className="mt-6 text-sm text-mute-dark">
              Business / pro card <span className="font-display text-2xl font-bold text-white">{formatPrice(pro.price)}</span>
            </p>
          )}
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <button
              type="button"
              onClick={() =>
                startOrder({ service: 'NFC card', design: '', message: 'I want a business / pro card for my business.' })
              }
              className="lift ig-gradient inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-bold text-ink"
            >
              Order a business card <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId('designs')}
              className="lift inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 font-bold text-white hover:bg-white/10"
            >
              See all designs
            </button>
          </div>
        </Reveal>

        <div ref={ref} className="flex flex-col items-center">
          <Card3D
            label="Tapsy business"
            orientation="landscape"
            front="/assets/tapsy-card-front.webp"
            back="/assets/tapsy-card-back.webp"
            frontAlt="Front of the Tapsy business card: tapsy logo, 'Your socials, one tap away.' and a Tap here spot"
            backAlt="Back of the Tapsy business card: 'Tap or scan. See our work.', a QR code to the Tapsy website, plus Instagram, Facebook and email"
            active={inView}
          />
          <p className="mt-3 text-xs font-medium text-mute-dark">
            {reduced ? 'Use Flip to see the back' : finePointer ? 'Click the card to pause · drag to turn' : 'Tap the card to pause'}
          </p>
        </div>
      </div>
    </section>
  )
}
