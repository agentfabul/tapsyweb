import { useEffect, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { scrollToId } from '../lib/order'

/** Mobile-only "Order now" pill that appears after the hero and hides at the order section. */
export function FloatingOrder() {
  const [pastHero, setPastHero] = useState(false)
  const [atOrder, setAtOrder] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const order = document.getElementById('order')
    if (!hero || !order) return
    const heroObs = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0 })
    const orderObs = new IntersectionObserver(([e]) => setAtOrder(e.isIntersecting), { threshold: 0 })
    heroObs.observe(hero)
    orderObs.observe(order)
    return () => {
      heroObs.disconnect()
      orderObs.disconnect()
    }
  }, [])

  const show = pastHero && !atOrder

  return (
    <button
      type="button"
      onClick={() => scrollToId('order')}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-5 right-4 z-30 inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-6 text-base font-bold text-white shadow-[0_10px_30px_rgb(0_0_0/0.35)] ring-2 ring-white/90 transition-all duration-300 md:hidden ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ShoppingBag size={18} aria-hidden="true" /> Order now
    </button>
  )
}
