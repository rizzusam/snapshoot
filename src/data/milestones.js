import photos from './photos'

/**
 * Our Story timeline. Each chapter can carry an optional year — add your real
 * dates when ready (e.g. year: '2025'). Without a year, the chapter number shows.
 * image: optional photo path, shown beside the chapter (a designed placeholder shows until added).
 */
const milestones = [
  {
    year: null,
    title: 'Observing the gap',
    kicker: 'Moments were everywhere. Content wasn\'t.',
    text: 'Celebrations and launches were full of moments worth sharing, but turning them into polished content meant long waits, scattered files and expensive production.',
    image: photos.story[0],
  },
  {
    year: null,
    title: 'The idea',
    kicker: 'What if the edit happened on the spot?',
    text: 'Bring a professional creator to the moment, capture it with a storyteller\'s eye, and edit it right there, so it can be shared while it still matters.',
    image: photos.story[1],
  },
  {
    year: null,
    title: 'Building the workflow',
    kicker: 'Phone-first. Fast. Consistent.',
    text: 'We designed a creator workflow around modern phones and quick editing, with quality standards that keep every reel polished.',
    image: photos.story[2],
  },
  {
    year: null,
    title: 'Snapshoot today',
    kicker: 'Book a creator like you book a ride.',
    text: 'Shoots, instant edits and social-ready reels for weddings, events, brands and everyday celebrations, with Snapshoot Select for luxury occasions.',
    image: photos.story[3],
  },
]

export default milestones
