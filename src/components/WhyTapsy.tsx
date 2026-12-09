import { Paintbrush, RefreshCw, Smartphone, Zap } from 'lucide-react'
import { Reveal, SectionHeading } from './Reveal'

const BENEFITS = [
  { icon: Zap, title: 'One tap, instant follow', text: 'No more spelling out your @.', color: '#FF5C9A' },
  { icon: Smartphone, title: 'Works on any phone', text: 'iPhone and Android, no app.', color: '#7CF2A8' },
  { icon: Paintbrush, title: 'Your design, your vibe', text: 'Photo, name, colors.', color: '#FCAF45' },
  { icon: RefreshCw, title: 'Change your link anytime', text: 'Changed your handle? We re-program your card.', color: '#6EA8FF' },
]

export function WhyTapsy() {
  return (
    <section aria-labelledby="why-title" className="bg-ink py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="why-title" eyebrow="Why Tapsy" title="Isang tap lang, mutuals na kayo." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 70}>
              <div className="h-full rounded-3xl border border-white/[0.07] bg-ink-2 p-6">
                <span
                  className="flex size-12 items-center justify-center rounded-2xl"
                  style={{ background: `${b.color}1f`, color: b.color }}
                >
                  <b.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{b.title}</h3>
                <p className="mt-1.5 text-[15px] text-mute-dark">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
