// Replace the demo MP4 files in public/videos and edit titles here.
// The first six entries appear on Home. Add more entries for the full gallery.
export const portfolioCategories = [
  { id: 'all', label: 'All' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'events', label: 'Events' },
  { id: 'brands', label: 'Brands' },
  { id: 'select', label: 'Snapshoot Select' },
]

const reels = [
  ['reel1.mp4', 'Bridal Portrait', 'weddings'],
  ['reel2.mp4', 'Midnight Oud', 'brands'],
  ['reel3.mp4', 'Live on Stage', 'events'],
  ['reel4.mp4', 'The Bridal Edit', 'select'],
  ['reel5.mp4', 'In Motion', 'fashion'],
  ['reel6.mp4', 'Scent in Focus', 'brands'],
]
export default reels.map(([file, title, category]) => ({
  id: file, src: '/videos/' + file, title, category, type: 'video', orientation: 'portrait',
}))
