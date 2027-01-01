import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SnapshootSelect from '../../components/SnapshootSelect/SnapshootSelect'
import SmartVideo from '../../components/Media/SmartVideo'
import MagneticButton from '../../components/MagneticButton/MagneticButton'
import siteConfig from '../../data/siteConfig'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './Select.css'

const chapters = [
  { n: 'I', title: 'The Story', text: 'Before the day, we learn who you are as a couple — the rituals that matter, the people you love and the feeling you want your film to carry.' },
  { n: 'II', title: 'The Craft', text: 'A dedicated Select team captures your celebration with a cinematic eye, composing every frame for movement, light and emotion.' },
  { n: 'III', title: 'The Film', text: 'Your moments are crafted into elegant, editorial reels — refined in colour and pacing, ready to share while the celebration continues.' },
]

const experiences = ['Luxury weddings', 'Pre-wedding stories', 'Sangeet & mehendi', 'Exclusive private events', 'High-fashion editorials', 'Destination celebrations']

export default function Select() {
  useDocumentMeta('Snapshoot Select', 'Snapshoot Select — our premium content creation experience for luxury weddings, exclusive events and high-fashion storytelling.')
  const root = useRef(null)

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      q('.slp__chapter').forEach((el) => {
        gsap.from(el, { y: 60, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      })
      gsap.fromTo(q('.slp__film'), { clipPath: 'inset(20% 30% 20% 30%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut',
        scrollTrigger: { trigger: q('.slp__film-wrap')[0], start: 'top 85%', end: 'center center', scrub: 1 },
      })
      gsap.fromTo(q('.slp__film-inner'), { scale: 1.3 }, {
        scale: 1, ease: 'none', scrollTrigger: { trigger: q('.slp__film-wrap')[0], start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from(q('.slp__exp li'), { opacity: 0, y: 30, duration: 1.4, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: q('.slp__exp')[0], start: 'top 85%', once: true } })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <div ref={root} className="slp">
      <SnapshootSelect standalone />

      <section className="slp__chapters container" aria-label="The Select experience">
        <p className="slp__intro">An experience designed around a single idea: your celebration deserves to be remembered the way it felt.</p>
        <div className="slp__chapter-grid">
          {chapters.map((c) => (
            <article key={c.n} className="slp__chapter">
              <span className="slp__n">{c.n}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="slp__film-wrap" aria-label="Select film">
        <div className="slp__film">
          <div className="slp__film-inner">
            <SmartVideo src={siteConfig.selectVideo} tone="gold" hue={40} label="Snapshoot Select" sub="Wedding film" />
          </div>
        </div>
      </section>

      <section className="slp__exp-wrap container" aria-label="Select occasions">
        <h2 className="slp__h2">Crafted for moments<br />that deserve more.</h2>
        <ul className="slp__exp">
          {experiences.map((e) => <li key={e}>{e}</li>)}
        </ul>
      </section>

      <section className="slp__cta container" aria-label="Enquire about Select">
        <span className="slp__cta-kicker">By enquiry</span>
        <h2 className="slp__cta-title">Begin your<br /><em>Select</em> story.</h2>
        <p>Share your date and venue, and our Select team will get in touch to plan your experience.</p>
        <MagneticButton to="/booking?service=weddings&package=select" variant="gold" size="lg">Enquire about Select</MagneticButton>
      </section>
    </div>
  )
}
