import videos from './videos'

/**
 * Showreel videos. orientation: 'landscape' (16:9) or 'portrait' (9:16 Instagram reel).
 * Add vertical reels by appending entries with orientation: 'portrait'.
 */
const reels = [
  { id: 'reel-1', src: videos.weddingHighlights, poster: '', title: 'Wedding Highlights', category: 'Weddings', orientation: 'landscape' },
  { id: 'reel-2', src: videos.fashionInMotion, poster: '', title: 'Fashion in Motion', category: 'Fashion', orientation: 'landscape' },
  { id: 'reel-3', src: videos.celebrations, poster: '', title: 'Celebrations', category: 'Events', orientation: 'landscape' },
  { id: 'reel-4', src: videos.brandStories, poster: '', title: 'Brand Stories', category: 'Brands', orientation: 'landscape' },
  // { id: 'reel-5', src: videos.haldiMorning, title: 'Instagram Reel', category: 'Lifestyle', orientation: 'portrait' },
]

export default reels
