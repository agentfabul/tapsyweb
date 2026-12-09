import { CONTACT } from '../data/site'
import { InstagramIcon } from './icons'
import { Reveal } from './Reveal'

const POSTS = [
  { src: '/assets/promo-personal.webp', alt: 'Instagram post: "Your socials, one tap away." personal NFC cards' },
  { src: '/assets/promo-portfolio.webp', alt: 'Instagram post: "Your work, one tap away." web portfolio promo' },
  { src: '/assets/promo-love.webp', alt: 'Instagram post: "Say it with a website." love website promo' },
  { src: '/assets/promo-business.webp', alt: 'Instagram post: "Get your business online." business website promo' },
  { src: '/assets/promo-pro.webp', alt: 'Instagram post: "One tap. Every contact." business NFC card promo' },
]

export function SeenOnInstagram() {
  return (
    <section aria-labelledby="ig-title" className="border-t border-white/[0.06] bg-ink py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-pink">Seen on Instagram</p>
            <h2 id="ig-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              Fresh from our feed
            </h2>
          </div>
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lift inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-bold hover:bg-white/10"
          >
            <InstagramIcon size={18} /> Follow {CONTACT.instagramHandle}
          </a>
        </Reveal>
      </div>
      <div className="container-x">
      <ul className="no-scrollbar -mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {POSTS.map((p) => (
          <li key={p.src} className="w-[62vw] max-w-[260px] shrink-0 snap-start sm:w-[240px] lg:w-auto lg:max-w-none">
            <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl">
              <img
                src={p.src}
                alt={p.alt}
                width={720}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </a>
          </li>
        ))}
      </ul>
      </div>
    </section>
  )
}
