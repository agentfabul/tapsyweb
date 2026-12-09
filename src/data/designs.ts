// Card designs shown in the gallery. Images live in /public/assets/.
// To add a design: drop front/back images in public/assets, run `npm run images`,
// then add an entry below.

export type DesignCategory = 'students' | 'personal' | 'clean'

export interface Design {
  id: string
  name: string
  category: DesignCategory
  front: string
  back: string
  /** landscape = 1050×600, portrait = 640×1000 */
  orientation: 'landscape' | 'portrait'
  blurb: string
}

const a = (file: string) => `/assets/${file}.webp`

export const DESIGN_FILTERS: { id: 'all' | DesignCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'students', label: 'Students' },
  { id: 'personal', label: 'Personal' },
  { id: 'clean', label: 'Clean' },
]

export const designs: Design[] = [
  {
    id: 'mutuals',
    name: "Let's be mutuals",
    category: 'students',
    front: a('student-mutuals'),
    back: a('student-mutuals-back'),
    orientation: 'landscape',
    blurb: 'The friendly icebreaker for org fairs and first days.',
  },
  {
    id: 'student-id',
    name: 'Student Social ID',
    category: 'students',
    front: a('student-id'),
    back: a('student-id-back'),
    orientation: 'landscape',
    blurb: 'Looks like a school ID, works like a follow button.',
  },
  {
    id: 'notebook',
    name: 'Notebook',
    category: 'students',
    front: a('student-notebook'),
    back: a('student-notebook-back'),
    orientation: 'landscape',
    blurb: 'Handwritten vibes on grid paper. "add me on fb".',
  },
  {
    id: 'no-more-spelling',
    name: 'No more spelling out your @',
    category: 'students',
    front: a('student-dark'),
    back: a('student-dark-back'),
    orientation: 'landscape',
    blurb: 'Dark, bold and straight to the point.',
  },
  {
    id: 'personal-ig',
    name: 'Personal Instagram card',
    category: 'personal',
    front: a('personal-ig-front'),
    back: a('personal-ig-back'),
    orientation: 'portrait',
    blurb: 'Your photo, name and IG QR in the Instagram gradient.',
  },
  {
    id: 'personal-fb',
    name: 'Personal Facebook card',
    category: 'personal',
    front: a('personal-fb-front'),
    back: a('personal-fb-back'),
    orientation: 'portrait',
    blurb: 'Facebook blue, your profile and a QR to add you.',
  },
  {
    id: 'tapsy-business',
    name: 'Tapsy business card',
    category: 'personal',
    front: a('tapsy-card-front'),
    back: a('tapsy-card-back'),
    orientation: 'landscape',
    blurb: 'Our own card: bold logo up front, a QR to our website on the back.',
  },
  {
    id: 'pro',
    name: 'Pro business card',
    category: 'personal',
    front: a('pro-front'),
    back: a('pro-back'),
    orientation: 'landscape',
    blurb: 'Name, title, phone, email and socials. One tap.',
  },
  {
    id: 'clean-ig',
    name: 'Clean Instagram',
    category: 'clean',
    front: a('clean-ig'),
    back: a('clean-ig-back'),
    orientation: 'landscape',
    blurb: 'Minimal black and white. Just your @.',
  },
  {
    id: 'clean-fb',
    name: 'Clean Facebook',
    category: 'clean',
    front: a('clean-fb'),
    back: a('clean-fb-back'),
    orientation: 'landscape',
    blurb: 'Minimal black and white for your page.',
  },
]
