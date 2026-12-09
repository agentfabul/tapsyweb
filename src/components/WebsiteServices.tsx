import { Check, Gift, MessageCircle } from 'lucide-react'
import { services } from '../data/services'
import { useOrder } from '../lib/order'
import { Reveal, SectionHeading } from './Reveal'
import { WebsiteCarousel3D, BrowserWindow } from './WebsiteCarousel3D'

export function WebsiteServices() {
  const { startOrder } = useOrder()

  return (
    <section id="websites" aria-labelledby="websites-title" className="bg-off py-20 text-ink sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="websites-title"
          tone="light"
          eyebrow="Websites"
          title="More than a card. Your own website."
          sub="We design and build it. Your Tapsy card opens it with one tap."
        />

        <Reveal className="mt-12 overflow-hidden rounded-[28px] bg-[#161616] px-5 py-6 text-white sm:px-8 sm:py-8">
          <div className="mb-2 flex items-baseline gap-2">
            <span className="font-display text-xl font-bold sm:text-2xl" style={{ letterSpacing: '-0.05em' }}>
              tapsy <span className="text-[#6B6B6B]">websites</span>
            </span>
          </div>
          <WebsiteCarousel3D />
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-xl gap-6 lg:max-w-none lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 80} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_rgb(0_0_0/0.05)] sm:p-5">
                <div className="aspect-[560/384]">
                  <BrowserWindow service={s} />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-5">
                  <p className="inline-flex items-center gap-2 text-sm font-bold text-mute-light">
                    <span className="size-2.5 rounded-full" style={{ background: s.dot }} aria-hidden="true" />
                    {s.name}
                  </p>
                  <h3
                    className={
                      s.id === 'love'
                        ? 'mt-2 font-serif text-[1.7rem] font-bold italic leading-tight'
                        : 'mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.03em]'
                    }
                  >
                    {s.pitch}
                  </h3>
                  {s.note && <p className="mt-2 text-[15px] text-mute-light">{s.note}</p>}
                  <ul className="mt-4 grid gap-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[15px]">
                        <Check size={18} className="mt-0.5 shrink-0 text-[#16a34a]" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => startOrder({ service: s.orderService, design: '' })}
                      className="lift inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 font-bold text-white hover:bg-black"
                    >
                      <MessageCircle size={18} aria-hidden="true" /> Ask about this
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="ig-gradient flex flex-col items-center justify-between gap-4 rounded-3xl p-[2px] sm:flex-row">
            <div className="flex w-full flex-col items-center justify-between gap-4 rounded-[22px] bg-white px-5 py-5 text-center sm:flex-row sm:px-7 sm:text-left">
              <div className="flex items-center gap-3">
                <span className="ig-gradient flex size-11 shrink-0 items-center justify-center rounded-full text-white">
                  <Gift size={20} aria-hidden="true" />
                </span>
                <p className="text-base font-bold sm:text-lg">
                  <span className="mr-2 rounded-full bg-ink px-2.5 py-0.5 align-middle text-xs font-bold uppercase tracking-wider text-white">
                    Bundle
                  </span>
                  Website + NFC card that opens it. Ask for the bundle price.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startOrder({ service: 'Website + card bundle', design: '' })}
                className="lift inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border-2 border-ink px-5 font-bold"
              >
                Ask for the bundle
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
