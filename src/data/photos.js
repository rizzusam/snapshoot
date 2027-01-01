/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE PHOTOS & LOGOS — change file names here only.
 * ─────────────────────────────────────────────────────────────
 *  Files live in /public/photos/<folder>/ and /public/logos/.
 *  '/photos/packages/half-day.jpg' means public/photos/packages/half-day.jpg
 *
 *  • Replace a photo by saving yours with the same name, or edit the name here.
 *  • JPG / PNG / WebP all work. Photos are shown at full quality,
 *    with object-fit: cover so they keep their aspect ratio.
 *  • Missing files show a designed placeholder instead of a broken image.
 */
const photos = {
  // Logos (public/logos/) — your original logo, unchanged
  logo: '/logos/snapshoot-logo.png', // transparent version used in the navbar
  logoOriginal: '/logos/snapshoot-logo-original.png', // your original file
  selectLogo: '/logos/snapshoot-select.png', // optional Snapshoot Select logo

  // Hero (public/photos/hero/)
  heroHand: '/photos/hero/hero-hand.png', // optional cut-out hand behind the phone

  // Package cards (public/photos/packages/)
  packages: {
    hourly: '/photos/packages/hourly.jpg',
    halfDay: '/photos/packages/half-day.jpg',
    fullDay: '/photos/packages/full-day.jpg',
    corporate: '/photos/packages/corporate.jpg',
    creators: '/photos/packages/creators.jpg',
  },

  // Weddings (public/photos/weddings/)
  wedding: '/photos/weddings/wedding.jpg', // wedding package cards + service card
  engagement: '/photos/weddings/engagement.jpg',

  // Fashion (public/photos/fashion/)
  fashion: '/photos/fashion/fashion.jpg',

  // Services section (public/photos/portfolio/)
  services: {
    birthdays: '/photos/portfolio/birthdays.jpg',
    corporate: '/photos/portfolio/corporate.jpg',
    business: '/photos/portfolio/business.jpg',
    product: '/photos/portfolio/product.jpg',
    personal: '/photos/portfolio/personal.jpg',
  },

  // Our Story timeline (public/photos/story/)
  story: [
    '/photos/story/chapter-1.jpg',
    '/photos/story/chapter-2.jpg',
    '/photos/story/chapter-3.jpg',
    '/photos/story/chapter-4.jpg',
  ],

  // Snapshoot Select (public/photos/select/) — add photos and use them in pages/Select
  select: [],
}

export default photos
