// ─────────────────────────────────────────────────────────────
//  ALL PRICES LIVE HERE. Change a number and the site updates.
//  Anything written as '[PRICE]' or '[X]' is a placeholder
//  that shows on the site as-is until you replace it.
// ─────────────────────────────────────────────────────────────

/** A price can be a number (299), a range ({ min: 499, max: 699 }) or a placeholder string ('[PRICE]'). */
export type Price = number | { min: number; max: number } | string

export interface PricingPlan {
  id: string
  name: string
  price: Price
  /** Shown before the price, e.g. "from" */
  prefix?: string
  description: string
  features: string[]
  highlighted?: boolean
  badge?: string
  /** Pre-fills the order form when the plan's button is clicked */
  orderService: string
}

export const nfcPlans: PricingPlan[] = [
  {
    id: 'student',
    name: 'Student card',
    price: 299,
    description: 'For blockmates, orgs and new friends.',
    features: ['Choose a student design', 'Your name + @handle', 'NFC + QR code', 'Opens Instagram or Facebook'],
    orderService: 'NFC card',
  },
  {
    id: 'personal',
    name: 'Personal card',
    price: 399,
    description: 'With your photo and a QR on the back.',
    features: ['Your photo on the card', 'Full custom colors', 'NFC + QR code', 'Free re-programming'],
    highlighted: true,
    badge: 'Most popular',
    orderService: 'NFC card',
  },
  {
    id: 'pro',
    name: 'Business / pro card',
    price: { min: 499, max: 699 },
    description: 'For freelancers, shops and teams.',
    features: ['Logo + brand colors', 'Phone, email and socials', 'Links to any website', 'Matte or glossy finish'],
    orderService: 'NFC card',
  },
]

export const nfcDeals = {
  barkada: { cards: 3, price: '[PRICE]' as Price },
  bulkMinimum: 10,
}

export const websitePlans: PricingPlan[] = [
  {
    id: 'portfolio',
    name: 'Web portfolio',
    price: '[PRICE]',
    prefix: 'from',
    description: 'Projects, resume and contact, all in one link.',
    features: ['[X] pages', '[X] rounds of revisions', 'Ready in [X] days', 'NFC card add-on'],
    orderService: 'Web portfolio',
  },
  {
    id: 'love',
    name: 'Love website',
    price: '[PRICE]',
    prefix: 'from',
    description: 'Photos, your story and a surprise letter.',
    features: ['[X] pages', '[X] rounds of revisions', 'Ready in [X] days', 'NFC card add-on'],
    highlighted: true,
    badge: 'Gift idea',
    orderService: 'Love website',
  },
  {
    id: 'business',
    name: 'Business website',
    price: '[PRICE]',
    prefix: 'from',
    description: 'Menu or services, map and order buttons.',
    features: ['[X] pages', '[X] rounds of revisions', 'Ready in [X] days', 'NFC card add-on'],
    orderService: 'Business website',
  },
]

export function formatPrice(price: Price): string {
  if (typeof price === 'number') return `₱${price.toLocaleString('en-PH')}`
  if (typeof price === 'string') return `₱${price}`
  return `₱${price.min.toLocaleString('en-PH')}–₱${price.max.toLocaleString('en-PH')}`
}
