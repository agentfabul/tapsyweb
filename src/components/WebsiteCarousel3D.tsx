import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Pause, RotateCw } from 'lucide-react'
import { services, type Service } from '../data/services'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'

const STEP = 360 / services.length // 120°
const RADIUS = 440 // translateZ
const SPEED = 360 / 18 // 18s per full turn → 20°/s
const STAGE_W = 1120
const STAGE_H = 560
const EASE = 'transform 0.9s cubic-bezier(.2,.8,.2,1)'

/** A browser window mockup showing one sample site. */
export function BrowserWindow({ service, lazy = true }: { service: Service; lazy?: boolean }) {
  return (
    <div className="flex size-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_30px_60px_rgb(0_0_0/0.45)]">
      <div className="flex h-[34px] shrink-0 items-center gap-[7px] bg-[#ECECEC] px-3.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#FF5F57]" />
        <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="size-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex h-5 flex-1 items-center rounded-md bg-white pl-2.5 text-[11px] text-[#555]">
          {service.url}
        </span>
      </div>
      <img
        src={service.image}
        alt={service.imageAlt}
        width={1280}
        height={800}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        draggable={false}
        className="block min-h-0 w-full flex-1 select-none object-cover object-top"
      />
    </div>
  )
}

function Chips({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Choose a sample website">
      {services.map((s, i) => {
        const on = i === active
        return (
          <button
            key={s.id}
            type="button"
            aria-pressed={on}
            onClick={() => onSelect(i)}
            className={`lift inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-[13px] font-bold sm:gap-2.5 sm:px-5 sm:text-[15px] ${
              on ? 'border-white bg-white text-ink' : 'border-[#333] bg-transparent text-white hover:bg-white/10'
            }`}
          >
            <span className="size-2.5 rounded-full" style={{ background: s.dot }} aria-hidden="true" />
            {s.name}
          </button>
        )
      })}
    </div>
  )
}

/** Mobile fallback: one site at a time, swipe or use the chips. */
function Slider() {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const item = el.firstElementChild as HTMLElement | null
    if (!item) return
    const i = Math.round(el.scrollLeft / (item.offsetWidth + 16))
    setActive(Math.max(0, Math.min(services.length - 1, i)))
  }

  const select = (i: number) => {
    const el = track.current
    const item = el?.children[i] as HTMLElement | undefined
    if (!el || !item) return
    el.scrollTo({ left: item.offsetLeft - el.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' })
    setActive(i)
  }

  return (
    <div>
      <div
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[7.5%] pb-6 pt-2"
        aria-label="Sample websites, swipe to see more"
        tabIndex={0}
      >
        {services.map((s, i) => (
          <div key={s.id} className="aspect-[560/384] w-[85%] shrink-0 snap-center">
            <BrowserWindow service={s} lazy={i > 0} />
          </div>
        ))}
      </div>
      <Chips active={active} onSelect={select} />
    </div>
  )
}

/** Desktop/tablet: three browser windows on a spinning 3D ring. */
function Ring() {
  const reduced = useReducedMotion()
  const [spinning, setSpinning] = useState(!reduced)
  const [active, setActive] = useState(0)
  const [scale, setScale] = useState(1)
  const [visible, setVisible] = useState(true)

  const wrap = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const angle = useRef(0)
  const activeRef = useRef(0)
  const drag = useRef<{ startX: number; startAngle: number; wasSpinning: boolean; moved: boolean } | null>(null)

  const apply = useCallback((transition = 'none') => {
    if (!ring.current) return
    ring.current.style.transition = transition
    ring.current.style.transform = `rotateX(-6deg) rotateY(${angle.current}deg)`
    const i = (((Math.round(-angle.current / STEP) % services.length) + services.length) % services.length)
    if (i !== activeRef.current) {
      activeRef.current = i
      setActive(i)
    }
  }, [])

  useEffect(() => {
    if (reduced) setSpinning(false)
  }, [reduced])

  // Fit the stage to the available width
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / STAGE_W)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Only animate while on screen
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Continuous spin
  useEffect(() => {
    if (!spinning || !visible) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      angle.current -= SPEED * dt
      apply()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [spinning, visible, apply])

  const goTo = (i: number) => {
    setSpinning(false)
    const target = -STEP * i
    angle.current = target + 360 * Math.round((angle.current - target) / 360)
    apply(reduced ? 'none' : EASE)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || e.button !== 0) return
    drag.current = { startX: e.clientX, startAngle: angle.current, wasSpinning: spinning, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true
      setSpinning(false)
    }
    if (d.moved) {
      angle.current = d.startAngle + (dx * 0.35) / scale
      apply()
    }
  }
  const onPointerUp = () => {
    const d = drag.current
    drag.current = null
    if (!d?.moved) return
    if (d.wasSpinning && !reduced) setSpinning(true)
    else goTo(activeRef.current)
  }

  return (
    <div>
      <div className="mb-2 flex justify-end">
        {!reduced && (
          <button
            type="button"
            onClick={() => setSpinning((s) => !s)}
            aria-pressed={!spinning}
            className="lift inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-ink"
          >
            {spinning ? <Pause size={16} aria-hidden="true" /> : <RotateCw size={16} aria-hidden="true" />}
            {spinning ? 'Pause' : 'Spin 360°'}
          </button>
        )}
      </div>

      <div ref={wrap} className="relative w-full" style={{ height: STAGE_H * scale }}>
        <div
          className="absolute left-1/2 top-0 cursor-grab select-none active:cursor-grabbing"
          style={{
            width: STAGE_W,
            height: STAGE_H,
            marginLeft: -STAGE_W / 2,
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
            perspective: '1700px',
            touchAction: 'pan-y',
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div
            ref={ring}
            className="absolute left-1/2 top-[44%] size-0"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-6deg) rotateY(0deg)' }}
          >
            {services.map((s, i) => (
              <div
                key={s.id}
                className="absolute"
                style={{
                  width: 560,
                  height: 384,
                  left: -280,
                  top: -192,
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
                }}
                aria-hidden={i !== active}
              >
                <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
                  <BrowserWindow service={s} />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center rounded-[14px] border border-[#2E2E2E] bg-[#1E1E1E]"
                  style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                  <span className="font-display text-[44px] font-bold text-[#3A3A3A]" style={{ letterSpacing: '-2px' }}>
                    tapsy
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-1/2 h-10 w-[760px] -translate-x-1/2 rounded-[50%] bg-black/60 blur-[18px]"
          />
        </div>
      </div>

      <div className="mt-2">
        <Chips active={active} onSelect={goTo} />
      </div>
    </div>
  )
}

export function WebsiteCarousel3D() {
  const wide = useMediaQuery('(min-width: 640px)')
  return wide ? <Ring /> : <Slider />
}
