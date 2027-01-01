/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE VIDEOS — change file names here only.
 * ─────────────────────────────────────────────────────────────
 *  Files live in /public/videos/<folder>/.  A path here like
 *  '/videos/reels/celebrations.mp4' means the file
 *  public/videos/reels/celebrations.mp4
 *
 *  • To REPLACE a video: drop your file in the folder with the same
 *    name, or change the file name below.
 *  • To ADD a video: add a line here, then use it in
 *    src/data/portfolio.js or src/data/reels.js.
 *  • Missing files never break the site: a designed placeholder shows.
 *  • Export as H.264 MP4. 9:16 for vertical reels, 16:9 for landscape.
 *    Videos are used exactly as you supply them (no re-compression).
 */
const videos = {
  // Logo intro played when the site opens (public/videos/intro/)
  intro: '/videos/intro/snapshoot-intro.mp4',

  // Hero (public/videos/hero/)
  heroVertical: '/videos/hero/hero-vertical.mp4', // 9:16, plays inside the phone

  // Weddings (public/videos/weddings/)
  weddingHighlights: '/videos/weddings/wedding-highlights.mp4', // 16:9
  haldiMorning: '/videos/weddings/haldi-morning.mp4', // 9:16

  // Fashion (public/videos/fashion/)
  fashionInMotion: '/videos/fashion/fashion-in-motion.mp4', // 16:9
  studioLookbook: '/videos/fashion/studio-lookbook.mp4', // 9:16

  // Other reels (public/videos/reels/)
  celebrations: '/videos/reels/celebrations.mp4', // 16:9
  brandStories: '/videos/reels/brand-stories.mp4', // 16:9
  birthdayNight: '/videos/reels/birthday-night.mp4', // 9:16
  cafeLaunch: '/videos/reels/cafe-launch.mp4', // 9:16
  cityWalk: '/videos/reels/city-walk.mp4', // 9:16
  weekendDiaries: '/videos/reels/weekend-diaries.mp4', // 16:9
  creator: '/videos/reels/creator.mp4', // 9:16, shown on the Creators page

  // Snapshoot Select (public/videos/select/)
  selectFilm: '/videos/select/select-film.mp4', // 16:9 luxury wedding film
}

export default videos
