// Real customer reviews only. The Testimonials section stays hidden while this list is empty.
// Example entry: { name: 'Ana', role: 'BS Psych, 2nd year', quote: '...' }
export interface Testimonial {
  name: string
  role?: string
  quote: string
}

export const testimonials: Testimonial[] = []
