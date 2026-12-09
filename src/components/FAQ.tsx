import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/faq'
import { Reveal, SectionHeading } from './Reveal'

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-20 text-ink sm:py-28">
      <div className="container-x max-w-3xl">
        <SectionHeading id="faq-title" tone="light" eyebrow="FAQ" title="Questions? We got you." />
        <Reveal className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold sm:text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  size={22}
                  className="shrink-0 text-mute-light transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 pr-10 text-[15px] text-mute-light sm:text-base">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
