import videos from './videos'
import photos from './photos'

/**
 * Global, editable site configuration.
 * Update the contact details below before going live.
 */
const siteConfig = {
  brand: 'Snapshoot',
  tagline: 'Shot in Moments. Ready in Minutes.',

  // WhatsApp number in international format, digits only (country code first, no "+").
  // Example for India: '919876543210'. Booking enquiries open WhatsApp with this number.
  whatsappNumber: '910000000000',

  email: 'hello@snapshoot.in',
  instagram: 'https://www.instagram.com/',
  instagramHandle: '@snapshoot',

  logo: photos.logo,
  // Animated logo intro, played every time the site is opened or refreshed (black background, logo centred).
  // Set to null to use the built-in camera intro instead.
  introVideo: videos.intro,
  // Second of the intro video at which the site opens. The logo is complete at ~3.15s,
  // so 4.4 holds the finished logo for ~1.25s. Raise it (max 5) to hold longer.
  introEndAt: 3.0,
  selectLogo: photos.selectLogo,

  // Where the red lightning bolt sits inside your logo image (percent of width / height).
  // Used to position the electric effect in the intro animation.
  logoBoltPosition: { x: 42, y: 50 },

  // Background showreel clips used in the hero (cross-fade between them).
  heroVideos: [videos.weddingHighlights, videos.fashionInMotion, videos.celebrations, videos.brandStories],
  selectVideo: videos.selectFilm,

  // Vertical (9:16) reel shown inside the phone in the hero.
  heroVerticalVideo: videos.heroVertical,
  // Optional transparent PNG of a hand holding a phone (cut-out). Shown behind the phone mockup if present.
  heroHandImage: photos.heroHand,

  // Snapshoot app launch date for the countdown on /app, e.g. '2027-03-01T10:00:00+05:30'.
  // Leave null to show 'Coming soon' without a countdown.
  appLaunchDate: null,
}

export const isWhatsappConfigured = () => !/^9?1?0+$/.test(siteConfig.whatsappNumber)

export const whatsappLink = (message = '') =>
  `https://wa.me/${siteConfig.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export default siteConfig
