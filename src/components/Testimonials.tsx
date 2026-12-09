import { testimonials } from '../data/testimonials'
import { Reveal, SectionHeading } from './Reveal'

/** Hidden until there are real reviews in src/data/testimonials.ts. Never add made-up reviews. */
export function Testimonials() {
  if (testimonials.length === 0) return null
  return (
    <section aria-labelledby="reviews-title" className="bg-ink py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title="People are tapping." />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name + i} delay={i * 70}>
              <figure className="h-full rounded-3xl border border-white/[0.07] bg-ink-2 p-6">
                <blockquote className="text-[17px] leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-bold">{t.name}</span>
                  {t.role && <span className="text-mute-dark"> · {t.role}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
