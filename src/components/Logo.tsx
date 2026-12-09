import { NfcArcs } from './icons'

/** The Tapsy mark: a white rounded card tilted −10° with NFC arcs. */
export function LogoMark({ className = '', ink = '#111111' }: { className?: string; ink?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-[7px] bg-white ${className}`}
      style={{ width: 38, height: 24, transform: 'rotate(-10deg)', color: ink }}
    >
      <NfcArcs size={17} strokeWidth={2.6} />
    </span>
  )
}

export function Logo({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span
        className={`font-display font-bold leading-none ${size === 'lg' ? 'text-4xl' : 'text-[26px]'}`}
        style={{ letterSpacing: '-0.05em' }}
      >
        tapsy
      </span>
    </span>
  )
}
