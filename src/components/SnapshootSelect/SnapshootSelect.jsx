import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SmartVideo from '../Media/SmartVideo'
import Logo from '../Logo/Logo'
import MagneticButton from '../MagneticButton/MagneticButton'
import siteConfig from '../../data/siteConfig'
import './SnapshootSelect.css'

export const selectHighlights = [
  'Luxury Weddings',
  'Premium Experience',
  'Cinematic Storytelling',
  'Shot on Pro Model iPhones',
  'Exclusive Content Creation',
]

/**
 * The mood shift: black & champagne gold, upright serif, slow cinematic motion.
 * Entering feels like the opening titles of a wedding film — a letterbox opens,
 * the film slowly zooms, gold light breathes across the frame.
 */
export default function SnapshootSelect({ standalone = false }) {
  const root = useRef(null)

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Letterbox opening + slow zoom as the section enters
      gsap.fromTo(q('.sel__film'),
        { clipPath: 'inset(38% 0% 38% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 5%', scrub: 1 } })
      gsap.fromTo(q('.sel__film-inner'), { scale: 1.35 }, {
        scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to(q('.sel__film-inner'), {
        yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.from(q('.sel__line-inner'), {
        yPercent: 110, duration: 1.8, ease: 'expo.out', stagger: 0.14,
        scrollTrigger: { trigger: q('.sel__headline')[0], start: 'top 80%', once: true },
      })
      gsap.from(q('[data-sel-fade]'), {
        opacity: 0, y: 30, duration: 1.6, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: q('.sel__body')[0], start: 'top 85%', once: true },
      })
      gsap.from(q('.sel__hl'), {
        opacity: 0, x: -24, duration: 1.4, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: q('.sel__list')[0], start: 'top 85%', once: true },
      })
      gsap.from(q('.sel__rule'), {
        scaleX: 0, duration: 2, ease: 'expo.inOut',
        scrollTrigger: { trigger: root.current, start: 'top 60%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} id="select" className={`sel ${standalone ? 'sel--standalone' : ''}`} aria-label="Snapshoot Select">
      <div className="sel__veil" aria-hidden="true" />
      <div className="sel__film" aria-hidden="true">
        <div className="sel__film-inner">
          <SmartVideo src={siteConfig.selectVideo} tone="gold" hue={40} />
        </div>
        <div className="sel__film-shade" />
        <div className="sel__light" />
      </div>

      <div className="sel__content container">
        <div className="sel__top">
          <Logo variant="select" height={42} alt="Snapshoot Select" className="sel__logo" />
          <span className="sel__rule" aria-hidden="true" />
          <span className="sel__kicker">A Snapshoot experience</span>
        </div>

        <h2 className="sel__headline">
          <span className="sel__line"><span className="sel__line-inner">Beyond Weddings.</span></span>
          <span className="sel__line"><span className="sel__line-inner sel__line-inner--gold">Beyond Ordinary.</span></span>
        </h2>

        <div className="sel__body">
          <p className="sel__support" data-sel-fade>Where timeless love meets cinematic luxury.</p>
          <p className="sel__desc" data-sel-fade>
            Snapshoot Select is our premium content creation experience for luxury weddings,
            exclusive events and high-fashion storytelling.
          </p>
          <ul className="sel__list">
            {selectHighlights.map((h, i) => (
              <li key={h} className="sel__hl"><span className="sel__hl-num">{['I', 'II', 'III', 'IV', 'V'][i]}</span>{h}</li>
            ))}
          </ul>
          {!standalone && (
            <div data-sel-fade>
              <MagneticButton to="/select" variant="gold">Explore Snapshoot Select</MagneticButton>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
