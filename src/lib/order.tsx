import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export interface OrderDraft {
  name: string
  handle: string
  service: string
  design: string
  quantity: number
  message: string
}

const EMPTY: OrderDraft = { name: '', handle: '', service: 'NFC card', design: '', quantity: 1, message: '' }

interface OrderContextValue {
  draft: OrderDraft
  setDraft: (patch: Partial<OrderDraft>) => void
  /** Pre-fill the order form and scroll to it */
  startOrder: (patch: Partial<OrderDraft>) => void
}

const OrderContext = createContext<OrderContextValue | null>(null)

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [draft, setDraftState] = useState<OrderDraft>(EMPTY)
  const setDraft = useCallback((patch: Partial<OrderDraft>) => setDraftState((d) => ({ ...d, ...patch })), [])
  const startOrder = useCallback(
    (patch: Partial<OrderDraft>) => {
      setDraftState((d) => ({ ...d, ...patch }))
      scrollToId('order')
      // Move focus to the form once the scroll has started, for keyboard and screen reader users
      window.setTimeout(() => document.getElementById('order-name')?.focus({ preventScroll: true }), 600)
    },
    [],
  )
  const value = useMemo(() => ({ draft, setDraft, startOrder }), [draft, setDraft, startOrder])
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export function useOrder() {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrder must be used inside <OrderProvider>')
  return ctx
}

export function buildOrderMessage(d: OrderDraft): string {
  const needsQty = d.service === "NFC card" || d.service === "Website + card bundle"
  const details = [
    `Service: ${d.service}`,
    d.design ? `Design: ${d.design}` : null,
    needsQty ? `Quantity: ${d.quantity}` : null,
    d.name ? `Name: ${d.name}` : null,
    d.handle ? `My @ / link: ${d.handle}` : null,
  ].filter(Boolean)
  return ['Hi Tapsy! I want to order:', '', ...details, ...(d.message ? ['', d.message] : [])].join('\n')
}
