import photos from './photos'

/**
 * Packages — fully editable.
 *
 * price:     set a string such as '₹4,999' when final. While null, cards show "Get a Quote".
 * priceUnit: optional, e.g. 'per reel', shown after the price.
 * details:   any value left null is shown as "On request".
 * inclusions: what the package covers. Keep these to promises you can keep;
 *            add numbers (reels, hours) only once they are final.
 * image:     optional photo for the card (a designed placeholder shows until added).
 */

const baseInclusions = [
  'Professional Snapshoot creator',
  'Edited on the spot',
  'Mandatory Snapshoot logo watermark on all delivered reels',
  'Candid moments coverage',
  'Music-led, trend-aware edits',
  'Raw footage on request',
]

export const corePackages = [
  {
    id: 'hourly',
    group: 'core',
    name: 'Basic Instant Reel',
    icon: 'clock',
    tagline: 'A one-hour shoot for birthdays, proposals and quick brand content. Pay per reel.',
    image: photos.packages.hourly,
    price: '₹1,799',
    priceUnit: 'per reel',
    details: { duration: '1 hour', reels: '₹1,799 per reel', delivery: 'Instant, on the spot', rawFootage: 'Included', creator: null },
    inclusions: [
      '1-hour shoot',
      'Professional Snapshoot creator',
      'Edited on the spot',
      'Instant reel delivery',
      'Mandatory Snapshoot logo watermark on all delivered reels',
      'Raw footage included',
    ],
  },
  {
    id: 'half-day',
    group: 'core',
    name: 'Half Day',
    icon: 'sun',
    featured: true,
    tagline: 'Room to capture an evening, a launch or a celebration as it builds.',
    image: photos.packages.halfDay,
    price: '₹4,499',
    details: { duration: '3 hours', reels: '2 edited reels', delivery: null, rawFootage: null, creator: null },
    inclusions: ['3-hour shoot', '2 edited reels', ...baseInclusions],
  },
  {
    id: 'full-day',
    group: 'core',
    name: 'Full Day',
    icon: 'calendar',
    tagline: 'Start-to-finish coverage for weddings and full-day events.',
    image: photos.packages.fullDay,
    price: '₹8,999',
    details: { duration: '6 hours', reels: '4 edited reels', delivery: null, rawFootage: null, creator: null },
    inclusions: ['6-hour shoot', '4 edited reels', ...baseInclusions],
  },
]

export const specialityPackages = [
  {
    id: 'wedding',
    group: 'speciality',
    name: 'Wedding',
    service: 'weddings',
    tagline: 'Rituals, emotions and the dance floor, told as reels your family will replay.',
    image: photos.wedding,
    price: '₹13,499',
    details: { duration: null, reels: null, delivery: null, rawFootage: null, creator: null },
    inclusions: [...baseInclusions.slice(0, 4), 'Getting-ready and entry moments', 'Raw footage on request'],
  },
  {
    id: 'corporate',
    group: 'speciality',
    name: 'Corporate Events',
    service: 'corporate',
    tagline: 'Launches, conferences and offsites turned into polished highlights.',
    image: photos.packages.corporate,
    price: null,
    details: { duration: null, reels: null, delivery: null, rawFootage: null, creator: null },
    inclusions: [...baseInclusions.slice(0, 4), 'Brand-safe, clean edits', 'Raw footage on request'],
  },
  {
    id: 'creators',
    group: 'speciality',
    name: 'Creators & Brands',
    service: 'business',
    tagline: 'Scroll-stopping content for influencers, cafés, stores and products.',
    image: photos.packages.creators,
    price: null,
    details: { duration: null, reels: null, delivery: null, rawFootage: null, creator: null },
    inclusions: [...baseInclusions.slice(0, 3), 'Hooks planned for social platforms', 'Product and detail shots', 'Raw footage on request'],
  },
]

/**
 * Wedding packages — starting prices. Shown as their own section on /pricing.
 * events: how many events the package covers.
 */
const weddingInclusions = (events) => [
  events === 1 ? 'Covers one event' : `Covers up to ${events} events`,
  '4 hours of shoot per event',
  'Professional Snapshoot creator',
  'Edited on the spot',
   'Edited on the spot',
  'Mandatory Snapshoot logo watermark on all delivered reels',
  'Candid moments coverage',
  'Raw footage on request',
]

export const weddingPackages = [
  {
    id: 'wedding-basic',
    group: 'wedding',
    service: 'weddings',
    name: 'Basic',
    kicker: 'Single event',
    events: 1,
    tagline: 'One event, beautifully captured and turned into reels you can share the same day.',
    image: photos.wedding,
    price: '₹13,499',
    details: { duration: '4 hours per event', reels: null, delivery: null, rawFootage: null, creator: null },
    inclusions: weddingInclusions(1),
  },
  {
    id: 'wedding-silver',
    group: 'wedding',
    service: 'weddings',
    name: 'Silver',
    kicker: 'Three events',
    events: 3,
    tagline: 'Fuller coverage across three events, from the rituals to the celebrations.',
    image: photos.wedding,
    price: '₹42,999',
    details: { duration: '4 hours per event', reels: null, delivery: null, rawFootage: null, creator: null },
    inclusions: weddingInclusions(3),
  },
  {
    id: 'wedding-gold',
    group: 'wedding',
    service: 'weddings',
    name: 'Gold',
    kicker: 'Four events',
    events: 4,
    featured: true,
    tagline: 'Our most complete wedding package, covering four events end to end.',
    image: photos.wedding,
    price: '₹54,999',
    details: { duration: '4 hours per event', reels: null, delivery: null, rawFootage: null, creator: null },
    inclusions: weddingInclusions(4),
  },
]

/**
 * Customisation: price of each extra reel a client adds (in rupees).
 * It is never shown on its own: clients only see the updated total.
 */
export const extraReelAmount = 1500

/** Shown next to prices. Prices currently include no GST; set to '+ GST' when you start charging it. */
export const priceSuffix = ''

export const selectPackage = {
  id: 'select',
  group: 'select',
  name: 'Select',
  service: 'weddings',
  gold: true,
  tagline: 'Our luxury experience for weddings and exclusive events.',
  price: null,
  details: { duration: null, reels: null, delivery: null, rawFootage: null, creator: null },
  inclusions: ['Dedicated Select team', 'Cinematic storytelling', 'Shot on Pro Model iPhones', 'Exclusive content creation', 'Premium editorial edits', 'Raw footage on request'],
}

export const allPackages = [...corePackages, ...weddingPackages, ...specialityPackages, selectPackage]

export const detailLabels = {
  duration: 'Shoot duration',
  reels: 'Edited reels',
  delivery: 'Delivery time',
  rawFootage: 'Raw footage',
  creator: 'Creator',
}

/** Highlights shown in the scrolling strip on the pricing page. */
export const pricingFeatures = ['Professional creators', 'On-the-spot editing', 'Social-ready reels', 'Vertical-first framing', 'Booking on WhatsApp']

export default allPackages

/** Price with its unit, e.g. "₹1,799 per reel". Null while the price is not set. */
export const priceLabel = (p) => (p?.price ? `${p.price}${p.priceUnit ? ` ${p.priceUnit}` : ''}` : null)

/** '₹4,499' -> 4499 */
export const parsePrice = (price) => (price ? Number(String(price).replace(/[^\d]/g, '')) : null)

/** 4499 -> '₹4,499' (Indian digit grouping) */
export const formatINR = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`

/**
 * Reel selector for a package. Per-reel packages count total reels (min 1);
 * other packages count extra reels on top of what's included (min 0).
 */
export const reelOption = (pkg) => (pkg?.priceUnit === 'per reel'
  ? { label: 'Reels', min: 1, perReel: true }
  : { label: 'Extra reels', min: 0, perReel: false })

/** Total for a package with the chosen reel count, or null when the package has no set price. */
export const packageTotal = (pkg, count) => {
  const base = parsePrice(pkg?.price)
  if (!base) return null
  const opt = reelOption(pkg)
  return opt.perReel ? base * Math.max(1, count) : base + Math.max(0, count) * extraReelAmount
}
