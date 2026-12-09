import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export interface Card3DProps {
  front: string
  back: string
  frontAlt: string
  backAlt: string
  /** Short name used in labels, e.g. "Instagram" */
  label: string
  /** Animation offset in seconds (negative starts mid-spin), e.g. -2 */
  delay?: number
  /** Pause the spin, e.g. while the card is off-screen */
  active?: boolean
  /** Load the face images eagerly (above the fold) */
  priority?: boolean
  /** portrait = 640×1000 personal cards, landscape = standard 85.6×54 mm business card */
  orientation?: 'portrait' | 'landscape'
  className?: string
}

const faceBase: CSSProperties = {
  position: 'absolute',
  inset: 0,
  borderRadius: 18,
  overflow: 'hidden',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
}

const layer = (z: number, color: string): CSSProperties => ({
  position: 'absolute',
  inset: 0,
  borderRadius: 18,
  background: color,
  transform: `translateZ(${z}px)`,
})

/**
 * A card that spins 360° in CSS 3D.
 * Click/tap pauses or plays. Mouse users can drag sideways to turn it by hand.
 * With prefers-reduced-motion it stays still and shows a Flip button instead.
 */
export function Card3D({
  front,
  back,
  frontAlt,
  backAlt,
  label,
  delay = 0,
  active = true,
  priority = false,
  orientation = 'portrait',
  className = '',
}: Card3DProps) {
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(true)
  const [dragging, setDragging] = useState(false)
  const [flipped, setFlipped] = useState(false)

  const dragOffset = useRef(0)
  const drag = useRef<{ startX: number; startOffset: number; moved: boolean } | null>(null)
  const turnRef = useRef<HTMLDivElement>(null)
  const suppressClick = useRef(false)

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch' || e.button !== 0) return
    drag.current = { startX: e.clientX, startOffset: dragOffset.current, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true
      setDragging(true)
    }
    if (d.moved && turnRef.current) {
      dragOffset.current = d.startOffset + dx * 0.6
      turnRef.current.style.transform = `rotateY(${dragOffset.current}deg)`
    }
  }

  const endDrag = () => {
    const d = drag.current
    drag.current = null
    if (d?.moved) {
      suppressClick.current = true
      setDragging(false)
      setPlaying(true) // resume spinning after a manual turn
    }
  }

  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    setPlaying((p) => !p)
  }

  const [imgW, imgH] = orientation === 'landscape' ? [1050, 663] : [640, 1000]

  const faces = (
    <>
      <div aria-hidden="true" style={layer(0, '#DADADA')} />
      <div aria-hidden="true" style={layer(1.5, '#CFCFCF')} />
      <div aria-hidden="true" style={layer(-1.5, '#CFCFCF')} />
      <div style={{ ...faceBase, transform: 'translateZ(3px)' }}>
        <img
          src={front}
          alt={frontAlt}
          width={imgW}
          height={imgH}
          draggable={false}
          loading={priority ? 'eager' : 'lazy'}
          {...{ fetchpriority: priority ? 'high' : 'auto' }}
          decoding="async"
          className="size-full select-none object-cover"
        />
      </div>
      <div style={{ ...faceBase, transform: 'rotateY(180deg) translateZ(3px)' }}>
        <img
          src={back}
          alt={backAlt}
          width={imgW}
          height={imgH}
          draggable={false}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full select-none object-cover"
        />
      </div>
    </>
  )

  const size =
    orientation === 'landscape'
      ? 'h-[196px] w-[310px] sm:h-[265px] sm:w-[420px] lg:h-[303px] lg:w-[480px]'
      : 'h-[344px] w-[220px] sm:h-[400px] sm:w-[256px] lg:h-[450px] lg:w-[288px]'

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {reduced ? (
        <div style={{ perspective: '1400px' }}>
          <div
            className={`relative ${size}`}
            style={{ transformStyle: 'preserve-3d', transform: `rotateX(6deg) rotateY(${flipped ? 180 : 0}deg)` }}
          >
            {faces}
          </div>
        </div>
      ) : (
        // The button itself stays still, so the tap target never shrinks when the card is edge-on.
        <button
          type="button"
          aria-label={`${playing ? 'Pause' : 'Play'} ${label} card spin`}
          aria-pressed={!playing}
          onClick={onClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`relative block ${size} ${dragging ? 'cursor-grabbing' : 'cursor-grab'} select-none rounded-[18px] focus-visible:outline-offset-8`}
          style={{ perspective: '1400px', touchAction: 'pan-y' }}
        >
          <div ref={turnRef} className="size-full" style={{ transformStyle: 'preserve-3d' }}>
            <div
              className="card-spin relative size-full"
              style={{
                transformStyle: 'preserve-3d',
                animationDelay: `${delay}s`,
                animationPlayState: playing && active && !dragging ? 'running' : 'paused',
              }}
            >
              {faces}
            </div>
          </div>
        </button>
      )}

      {/* soft floor shadow */}
      <div aria-hidden="true" className="mt-8 h-6 w-[78%] rounded-[50%] bg-black/70 blur-[10px]" />

      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-mute-dark">
        <span>{label} card</span>
        {reduced ? (
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={`Flip ${label} card to see the ${flipped ? 'front' : 'back'}`}
            className="lift inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 text-white hover:bg-white/10"
          >
            <RotateCcw size={15} aria-hidden="true" /> Flip
          </button>
        ) : (
          <span
            aria-hidden="true"
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs transition-opacity ${
              playing ? 'opacity-0' : 'bg-white/10 text-white opacity-100'
            }`}
          >
            {playing ? <Play size={11} /> : <Pause size={11} />} Paused
          </span>
        )}
      </div>
    </div>
  )
}
