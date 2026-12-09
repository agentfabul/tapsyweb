import { useState } from 'react'
import { Check, Users } from 'lucide-react'
import { formatPrice, nfcDeals, nfcPlans, websitePlans, type PricingPlan } from '../data/pricing'
import { useOrder } from '../lib/order'
import { Reveal, SectionHeading } from './Reveal'

function PlanCard({ plan }: { plan: PricingPlan }) {
  const { startOrder } = useOrder()
  const hi = plan.highlighted
  return (
    <div
      className={`relative flex h-full flex-col rounded-3xl p-6 sm:p-7 ${
        hi ? 'bg-ink text-white shadow-[0_24px_60px_rgb(0_0_0/0.25)] lg:-my-3 lg:py-9' : 'border border-black/[0.07] bg-white text-ink'
      }`}
    >
      {plan.badge && (
        <span className="ig-gradient absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-bold text-ink shadow">
          {plan.badge}
        </span>
      )}
      <h3 className="text-lg font-bold">{plan.name}</h3>
      <p className={`mt-1 text-[15px] ${hi ? 'text-mute-dark' : 'text-mute-light'}`}>{plan.description}</p>
      <p className="mt-5 flex items-baseline gap-1.5">
        {plan.prefix && <span className={`text-sm font-semibold ${hi ? 'text-mute-dark' : 'text-mute-light'}`}>{plan.prefix}</span>}
        <span className="font-display text-4xl font-bold tracking-[-0.03em]">{formatPrice(plan.price)}</span>
      </p>
      <ul className="mt-6 grid gap-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[15px]">
            <Check size={18} className={`mt-0.5 shrink-0 ${hi ? 'text-[#7CF2A8]' : 'text-[#16a34a]'}`} aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-7">
        <button
          type="button"
          onClick={() => startOrder({ service: plan.orderService, message: `I'm interested in the ${plan.name}.` })}
          className={`lift inline-flex min-h-12 w-full items-center justify-center rounded-full font-bold ${
            hi ? 'bg-white text-ink' : 'bg-ink text-white hover:bg-black'
          }`}
        >
          {plan.orderService === 'NFC card' ? 'Order this card' : 'Ask about this'}
        </button>
      </div>
    </div>
  )
}

export function Pricing() {
  const [tab, setTab] = useState<'nfc' | 'web'>('nfc')
  const { startOrder } = useOrder()
  const plans = tab === 'nfc' ? nfcPlans : websitePlans
  const tabs = [
    { id: 'nfc' as const, label: 'NFC cards' },
    { id: 'web' as const, label: 'Websites' },
  ]

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-off py-20 text-ink sm:py-28">
      <div className="container-x">
        <SectionHeading id="pricing-title" tone="light" eyebrow="Pricing" title="Simple, student-friendly prices." />

        <Reveal className="mt-10 flex justify-center">
          <div role="tablist" aria-label="Pricing type" className="inline-flex rounded-full bg-black/[0.06] p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                id={`pricing-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                aria-controls="pricing-panel"
                onClick={() => setTab(t.id)}
                className={`min-h-11 rounded-full px-6 text-sm font-bold transition-colors ${
                  tab === t.id ? 'bg-ink text-white' : 'text-mute-light hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div id="pricing-panel" role="tabpanel" aria-labelledby={`pricing-tab-${tab}`} className="mt-12">
          <div className="mx-auto grid max-w-md items-stretch gap-6 lg:max-w-none lg:grid-cols-3 lg:gap-5">
            {plans.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          {tab === 'nfc' ? (
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="ig-gradient flex flex-col justify-between gap-4 rounded-3xl p-6 text-ink sm:flex-row sm:items-center">
                <p className="text-lg font-bold">
                  Barkada deal: {nfcDeals.barkada.cards} cards for{' '}
                  <span className="whitespace-nowrap">{formatPrice(nfcDeals.barkada.price)}</span>
                </p>
                <button
                  type="button"
                  onClick={() =>
                    startOrder({ service: 'NFC card', quantity: nfcDeals.barkada.cards, message: 'Barkada deal please!' })
                  }
                  className="lift inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-white"
                >
                  Get the deal
                </button>
              </div>
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-black/[0.07] bg-white p-6 sm:flex-row sm:items-center">
                <p className="flex items-center gap-3 text-lg font-bold">
                  <Users size={22} className="shrink-0" aria-hidden="true" />
                  Org / block orders ({nfcDeals.bulkMinimum}+): ask for bulk pricing.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    startOrder({ service: 'NFC card', quantity: nfcDeals.bulkMinimum, message: 'Bulk order for our org / block.' })
                  }
                  className="lift inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-white"
                >
                  Ask us
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-8 text-center text-[15px] text-mute-light">
              Every website can come with a Tapsy NFC card that opens it.{' '}
              <button
                type="button"
                onClick={() => startOrder({ service: 'Website + card bundle' })}
                className="font-bold text-ink underline underline-offset-4"
              >
                Ask for the bundle price
              </button>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
