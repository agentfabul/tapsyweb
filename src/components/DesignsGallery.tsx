import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { DESIGN_FILTERS, designs, type Design, type DesignCategory } from '../data/designs'
import { useOrder } from '../lib/order'
import { Reveal, SectionHeading } from './Reveal'

/** Subtle 3D tilt toward the cursor (mouse only, skipped with reduced motion). */
function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) translateZ(0)`
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}

function DesignModal({ design, onClose }: { design: Design | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { startOrder } = useOrder()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (design && !d.open) d.showModal()
    if (!design && d.open) d.close()
  }, [design])

  const portrait = design?.orientation === 'portrait'

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="design-modal-title"
      className="m-auto max-h-[92dvh] w-[min(960px,calc(100vw-2rem))] overflow-y-auto rounded-3xl bg-ink-2 p-0 text-white shadow-2xl"
    >
      {design && (
        <div className="p-5 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-pink">{design.category}</p>
              <h3 id="design-modal-title" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {design.name}
              </h3>
              <p className="mt-1 text-sm text-mute-dark">{design.blurb}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X size={20} />
            </button>
          </div>

          <div className={`grid gap-4 ${portrait ? 'grid-cols-2 sm:mx-auto sm:max-w-xl' : 'sm:grid-cols-2'}`}>
            {(['front', 'back'] as const).map((side) => (
              <figure key={side}>
                <img
                  src={design[side]}
                  alt={`${design.name}, ${side} of the card`}
                  width={portrait ? 640 : 1050}
                  height={portrait ? 1000 : 600}
                  className="w-full rounded-xl shadow-[0_20px_40px_rgb(0_0_0/0.45)]"
                />
                <figcaption className="mt-2 text-center text-xs font-semibold uppercase tracking-wider text-mute-dark">
                  {side}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-mute-dark">We’ll swap in your name, photo and @.</p>
            <button
              type="button"
              onClick={() => {
                onClose()
                startOrder({ service: 'NFC card', design: design.name })
              }}
              className="lift ig-gradient inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold text-ink"
            >
              Order this design <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function DesignsGallery() {
  const [filter, setFilter] = useState<'all' | DesignCategory>('all')
  const [open, setOpen] = useState<Design | null>(null)
  const shown = designs.filter((d) => filter === 'all' || d.category === filter)

  return (
    <section id="designs" aria-labelledby="designs-title" className="bg-ink py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="designs-title"
          eyebrow="Designs"
          title={
            <>
              Pick your <span className="text-pink">vibe</span>.
            </>
          }
          sub="Tap a design to see the front and back. Every card gets your name and @."
        />

        <Reveal className="mt-10 flex justify-center">
          <div role="group" aria-label="Filter designs" className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-white/[0.07] p-1">
            {DESIGN_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-bold sm:px-5 transition-colors ${
                  filter === f.id ? 'bg-white text-ink' : 'text-mute-dark hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => setOpen(d)}
                aria-label={`${d.name}: view front and back`}
                className="group block w-full rounded-3xl text-left"
              >
                <Tilt>
                  <div className="flex aspect-[4/3] items-center justify-center rounded-3xl border border-white/[0.06] bg-ink-2 p-6 transition-colors group-hover:border-white/15 group-hover:bg-ink-3">
                    <img
                      src={d.front}
                      alt=""
                      width={d.orientation === 'portrait' ? 640 : 1050}
                      height={d.orientation === 'portrait' ? 1000 : 600}
                      loading="lazy"
                      decoding="async"
                      className={`${
                        d.orientation === 'portrait' ? 'h-full w-auto' : 'w-full'
                      } rounded-[10px] shadow-[0_18px_40px_rgb(0_0_0/0.5)] ring-1 ring-white/10`}
                    />
                  </div>
                </Tilt>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-bold">{d.name}</span>
                  <span className="text-xs font-semibold capitalize text-mute-dark">{d.category}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <DesignModal design={open} onClose={() => setOpen(null)} />
    </section>
  )
}
