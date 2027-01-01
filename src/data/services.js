import photos from './photos'

/** Services shown on the home page and in the booking form. */
const services = [
  { id: 'weddings', title: 'Weddings', description: 'Rituals, vows and the in-between moments, edited into reels your family will replay for years.', image: photos.wedding, video: '', hue: 352 },
  { id: 'engagements', title: 'Engagements', description: 'The ring, the reactions and the first look — told as a short, beautiful story.', image: photos.engagement, video: '', hue: 8 },
  { id: 'birthdays', title: 'Birthdays', description: 'Candles, chaos and laughter, captured as it happens and ready before the party ends.', image: photos.services.birthdays, video: '', hue: 18 },
  { id: 'fashion', title: 'Fashion & Lifestyle', description: 'Editorial looks and lifestyle content with movement, mood and scroll-stopping pacing.', image: photos.fashion, video: '', hue: 330 },
  { id: 'corporate', title: 'Corporate Events', description: 'Launches, offsites and conferences turned into polished, share-ready highlights.', image: photos.services.corporate, video: '', hue: 220 },
  { id: 'business', title: 'Business Promotions', description: 'Short-form videos that show your space, your team and your offer in their best light.', image: photos.services.business, video: '', hue: 0 },
  { id: 'product', title: 'Product Shoots', description: 'Clean, detailed product reels designed for ads, listings and social feeds.', image: photos.services.product, video: '', hue: 200 },
  { id: 'personal', title: 'Personal Reels', description: 'Your day, your city, your story — a creator by your side to capture it beautifully.', image: photos.services.personal, video: '', hue: 280 },
]

export default services
