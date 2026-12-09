import { Palette, Printer, Smartphone } from 'lucide-react'
import { Reveal, SectionHeading } from './Reveal'
import { InstagramIcon, NfcArcs } from './icons'

const STEPS = [
  { icon: Palette, title: 'Pick a design and send us your @', text: 'Choose from our designs or ask for your own vibe.' },
  { icon: Printer, title: 'We print it and program it to your profile', text: 'Real PVC, NFC chip inside, QR on the card.' },
  { icon: Smartphone, title: 'Tap any phone, instant follow', text: 'They tap, your profile opens. That’s it.' },
]

/** Small looping scene: a phone moves to the card, then a "Followed!" toast pops up. */
function TapScene() {
  return (
    <div
      className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center"
      role="img"
      aria-label="Animation: a phone taps a Tapsy card and a Followed! notification appears"
    >
      {/* card */}
      <div className="relative flex h-[118px] w-[190px] -rotate-6 flex-col justify-between rounded-2xl bg-ink p-4 text-white shadow-[0_24px_50px_rgb(0_0_0/0.25)]">
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold" style={{ letterSpacing: '-0.05em' }}>tapsy</span>
          <NfcArcs size={18} />
        </div>
        <div>
          <p className="text-[13px] font-bold">@yourname</p>
          <p className="text-[10px] text-mute-dark">Tap to follow</p>
        </div>
        <span aria-hidden="true" className="anim-ring absolute right-6 top-6 size-14 rounded-full border-2 border-pink" />
      </div>

      {/* phone */}
      <div aria-hidden="true" className="anim-phone absolute right-[14%] top-[18%]">
        <div className="h-[132px] w-[68px] rounded-[16px] border-[3px] border-ink bg-white p-1 shadow-xl">
          <div className="flex h-full flex-col items-center justify-center gap-1.5 rounded-[11px] bg-off">
            <span className="size-6 rounded-full ig-gradient" />
            <span className="h-1.5 w-8 rounded-full bg-ink/20" />
            <span className="h-1.5 w-6 rounded-full bg-ink/10" />
          </div>
        </div>
      </div>

      {/* toast */}
      <div
        aria-hidden="true"
        className="anim-toast absolute left-1/2 top-2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white py-2 pl-2 pr-4 text-sm font-bold text-ink shadow-[0_10px_30px_rgb(0_0_0/0.15)]"
      >
        <span className="ig-gradient flex size-7 items-center justify-center rounded-full text-white">
          <InstagramIcon size={15} />
        </span>
        Followed!
      </div>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="overflow-hidden bg-off py-20 text-ink sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="how-title"
          tone="light"
          eyebrow="How it works"
          title="Three steps. Zero spelling."
          sub="No more “is it two Ls or one?” Just tap."
        />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <TapScene />
          </Reveal>
          <ol className="grid gap-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80}>
                <div className="flex items-start gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:p-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                    <s.icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d61f69]">Step {i + 1}</p>
                    <h3 className="mt-1 text-lg font-bold leading-snug">{s.title}</h3>
                    <p className="mt-1 text-[15px] text-mute-light">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
