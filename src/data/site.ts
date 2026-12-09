// Contact links. Edit here and they update everywhere on the site.
export const CONTACT = {
  instagramHandle: '@tapsy_dev_jl',
  instagramUrl: 'https://www.instagram.com/tapsy_dev_jl',
  facebookName: 'Tapsy',
  facebookUrl: 'https://www.facebook.com/share/1VjF188yGV/',
  email: 'tapsy0327@gmail.com',
  emailSubject: 'Tapsy NFC card order',
} as const

export const mailtoLink = (subject: string = CONTACT.emailSubject, body?: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const ANNOUNCEMENT = 'Launch promo: free design layout on your first card'

export const NAV_LINKS = [
  { label: 'Designs', href: '#designs' },
  { label: 'Websites', href: '#websites' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const
