// The three website services. Used by the 3D carousel and the service cards.

export interface Service {
  id: 'portfolio' | 'love' | 'business'
  name: string
  /** Fake address shown in the browser mockup */
  url: string
  /** Dot color on the carousel chips */
  dot: string
  pitch: string
  bullets: string[]
  note?: string
  image: string
  imageAlt: string
  /** Value used to pre-fill the order form */
  orderService: string
}

export const services: Service[] = [
  {
    id: 'portfolio',
    name: 'Web portfolio',
    url: 'juan.dev',
    dot: '#7CF2A8',
    pitch: 'Your work, one tap away.',
    bullets: ['Projects & resume', 'Mobile-friendly', 'Linked to your NFC card'],
    note: 'For students, fresh grads and freelancers.',
    image: '/assets/site-portfolio.webp',
    imageAlt: 'Sample web portfolio: dark site with "Hi, I\'m Juan. I build things for the web." and project cards',
    orderService: 'Web portfolio',
  },
  {
    id: 'love',
    name: 'Love website',
    url: 'for-mahal.site',
    dot: '#FF7FA3',
    pitch: 'Say it with a website.',
    bullets: ['Your photos & story', 'Surprise letter', 'Share it with one tap'],
    note: 'Great for anniversaries, birthdays, monthsaries and proposals.',
    image: '/assets/site-love.webp',
    imageAlt: 'Sample love website: soft pink "Happy 1st Anniversary, Mahal" page with photos',
    orderService: 'Love website',
  },
  {
    id: 'business',
    name: 'Business website',
    url: 'brewandco.ph',
    dot: '#E8B87A',
    pitch: 'Get your business online.',
    bullets: ['Mobile-first', 'Menu, map & contact', 'Pairs with NFC cards for your counter'],
    note: 'For small shops, cafés and services.',
    image: '/assets/site-business.webp',
    imageAlt: 'Sample business website for a café: "Good coffee, good mornings." with menu and location',
    orderService: 'Business website',
  },
]

export const ORDER_SERVICES = [
  'NFC card',
  'Web portfolio',
  'Love website',
  'Business website',
  'Website + card bundle',
] as const
