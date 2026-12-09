import type { ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

/** Fades and slides children up when they scroll into view. */
export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
}: {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
}) {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = 'dark',
  align = 'center',
  id,
}: {
  eyebrow?: string
  title: ReactNode
  sub?: ReactNode
  tone?: 'dark' | 'light'
  align?: 'center' | 'left'
  id?: string
}) {
  const muted = tone === 'dark' ? 'text-mute-dark' : 'text-mute-light'
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${tone === 'dark' ? 'text-pink' : 'text-[#d61f69]'}`}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="font-display text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      {sub && <p className={`mt-4 text-base sm:text-lg ${muted}`}>{sub}</p>}
    </Reveal>
  )
}
