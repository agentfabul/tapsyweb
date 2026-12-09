import { useState, type FormEvent } from 'react'
import { Check, Copy, Mail, Send } from 'lucide-react'
import { CONTACT, mailtoLink } from '../data/site'
import { ORDER_SERVICES } from '../data/services'
import { designs } from '../data/designs'
import { buildOrderMessage, useOrder } from '../lib/order'
import { FacebookIcon, InstagramIcon } from './icons'
import { Reveal } from './Reveal'

const field =
  'mt-1.5 block min-h-12 w-full rounded-xl border border-black/15 bg-white px-3.5 text-[16px] text-ink placeholder:text-[#8a8a8a] focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15'
const label = 'block text-sm font-semibold text-ink'

function ContactButtons() {
  const items = [
    {
      href: CONTACT.instagramUrl,
      label: 'DM us on Instagram',
      sub: CONTACT.instagramHandle,
      icon: <InstagramIcon size={24} />,
      iconBg: 'ig-gradient text-white',
      external: true,
    },
    {
      href: CONTACT.facebookUrl,
      label: 'Message us on Facebook',
      sub: `${CONTACT.facebookName} page`,
      icon: <FacebookIcon size={24} />,
      iconBg: 'bg-fb text-white',
      external: true,
    },
    {
      href: mailtoLink(),
      label: 'Email us',
      sub: CONTACT.email,
      icon: <Mail size={24} aria-hidden="true" />,
      iconBg: 'bg-ink text-white',
      external: false,
    },
  ]
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="lift flex min-h-[76px] items-center gap-4 rounded-2xl bg-white p-4 text-ink shadow-[0_10px_30px_rgb(0_0_0/0.12)] hover:shadow-[0_16px_40px_rgb(0_0_0/0.18)]"
        >
          <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${it.iconBg}`}>{it.icon}</span>
          <span className="min-w-0">
            <span className="block text-base font-bold leading-tight sm:text-lg">{it.label}</span>
            <span className="block truncate text-sm text-mute-light">{it.sub}</span>
          </span>
        </a>
      ))}
    </div>
  )
}

function OrderForm() {
  const { draft, setDraft } = useOrder()
  const [copied, setCopied] = useState(false)
  const needsQty = draft.service === 'NFC card' || draft.service === 'Website + card bundle'
  const showDesign = draft.service === 'NFC card' || draft.service === 'Website + card bundle'

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = draft.service === 'NFC card' ? CONTACT.emailSubject : `Tapsy ${draft.service} inquiry`
    window.location.href = mailtoLink(subject, buildOrderMessage(draft))
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage(draft))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 4000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-5 text-ink shadow-[0_20px_50px_rgb(0_0_0/0.15)] sm:p-7" aria-labelledby="order-form-title">
      <h3 id="order-form-title" className="text-xl font-bold">Order form</h3>
      <p className="mt-1 text-sm text-mute-light">Fill this in and we’ll open an email with your order ready to send.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="order-name" className={label}>Name</label>
          <input id="order-name" className={field} autoComplete="name" value={draft.name} onChange={(e) => setDraft({ name: e.target.value })} placeholder="Juan Dela Cruz" />
        </div>
        <div>
          <label htmlFor="order-handle" className={label}>Your @handle or link</label>
          <input id="order-handle" className={field} value={draft.handle} onChange={(e) => setDraft({ handle: e.target.value })} placeholder="@yourname" autoCapitalize="none" spellCheck={false} />
        </div>
        <div>
          <label htmlFor="order-service" className={label}>What do you want?</label>
          <select id="order-service" className={field} value={draft.service} onChange={(e) => setDraft({ service: e.target.value })}>
            {ORDER_SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        {showDesign ? (
          <div>
            <label htmlFor="order-design" className={label}>Card design</label>
            <select id="order-design" className={field} value={draft.design} onChange={(e) => setDraft({ design: e.target.value })}>
              <option value="">Not sure yet / custom</option>
              {designs.map((d) => (
                <option key={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
        ) : (
          <div className="hidden sm:block" />
        )}
        {needsQty && (
          <div>
            <label htmlFor="order-qty" className={label}>Quantity</label>
            <input
              id="order-qty"
              type="number"
              inputMode="numeric"
              min={1}
              max={500}
              className={field}
              value={draft.quantity}
              onChange={(e) => setDraft({ quantity: Math.max(1, Number(e.target.value) || 1) })}
            />
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor="order-message" className={label}>Message <span className="font-normal text-mute-light">(optional)</span></label>
          <textarea
            id="order-message"
            rows={3}
            className={`${field} py-3`}
            value={draft.message}
            onChange={(e) => setDraft({ message: e.target.value })}
            placeholder="Colors, deadline, anything you want us to know"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="lift inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 font-bold text-white hover:bg-black">
          <Send size={18} aria-hidden="true" /> Send order by email
        </button>
        <button
          type="button"
          onClick={copy}
          className="lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink px-5 font-bold"
        >
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          {copied ? 'Copied!' : 'Copy for DM'}
        </button>
      </div>
      <p className="mt-3 min-h-5 text-sm text-mute-light" aria-live="polite">
        {copied && (
          <>
            Now paste it in our{' '}
            <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline">Instagram</a> or{' '}
            <a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline">Facebook</a> DM.
          </>
        )}
      </p>
    </form>
  )
}

function QrCodes() {
  const codes = [
    { src: '/assets/qr-instagram.svg', label: 'Instagram', sub: CONTACT.instagramHandle, icon: <InstagramIcon size={16} />, href: CONTACT.instagramUrl },
    { src: '/assets/qr-facebook.svg', label: 'Facebook', sub: CONTACT.facebookName, icon: <FacebookIcon size={16} />, href: CONTACT.facebookUrl },
  ]
  return (
    <div className="rounded-3xl bg-white p-5 text-ink shadow-[0_20px_50px_rgb(0_0_0/0.15)] sm:p-7">
      <h3 className="text-xl font-bold">On your laptop?</h3>
      <p className="mt-1 text-sm text-mute-light">Scan with your phone camera to message us.</p>
      <div className="mt-5 grid grid-cols-2 gap-4">
        {codes.map((c) => (
          <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="group block text-center">
            <img
              src={c.src}
              alt={`QR code that opens Tapsy on ${c.label}`}
              width={200}
              height={200}
              loading="lazy"
              className="mx-auto w-full max-w-[200px] rounded-xl border border-black/10 p-2"
            />
            <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold group-hover:underline">
              {c.icon} {c.label}
            </span>
            <span className="block text-xs text-mute-light">{c.sub}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function OrderSection() {
  return (
    <section
      id="order"
      aria-labelledby="order-title"
      className="relative overflow-hidden py-20 text-white sm:py-28"
      style={{ background: 'linear-gradient(140deg, #E8308C 0%, #F7317B 38%, #FD5949 75%, #FCAF45 115%)' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(0_0_0/0.18),transparent_60%)]" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="order-title" className="font-display text-[2.6rem] font-bold leading-[1] tracking-[-0.04em] [text-shadow:0_2px_12px_rgb(0_0_0/0.15)] sm:text-6xl lg:text-7xl">
            Ready to be one tap away?
          </h2>
          <p className="mt-5 text-xl font-bold [text-shadow:0_1px_4px_rgb(0_0_0/0.2)]">
            Message us your @ and the design you like. We’ll handle the rest.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <ContactButtons />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <OrderForm />
          </Reveal>
          <Reveal delay={80}>
            <QrCodes />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
