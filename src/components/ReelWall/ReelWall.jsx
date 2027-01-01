import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SmartVideo from '../Media/SmartVideo'
import RevealText from '../RevealText/RevealText'
import MagneticButton from '../MagneticButton/MagneticButton'
import portfolio from '../../data/portfolio'
import { useLightbox } from '../../hooks/useLightbox'
import './ReelWall.css'

const HUES = { weddings: 352, fashion: 330, events: 18, brands: 220, lifestyle: 30 }

/**
 * A tilted 3D wall of vertical reels. As you scroll, the wall rises out of
 * perspective and flattens, columns drifting at different speeds.
 */
export default function ReelWall() {
  const root = useRef(null)
  const { openVideo } = useLightbox()
  const reels = portfolio.filter((p) => p.type === 'video')
  // Five columns, cycling through the available reels
  const cols = Array.from({ length: 5 }, (_, c) => Array.from({ length: 3 }, (_, r) => reels[(c * 3 + r * 2) % reels.length]))

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const plane = root.current.querySelector('.rwall__plane')
      gsap.fromTo(plane,
        { rotationX: 38, rotationZ: -9, scale: 0.86, y: 0 },
        { rotationX: 8, rotationZ: -3, scale: 1.02, y: 0, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
      root.current.querySelectorAll('.rwall__col').forEach((col, i) => {
        gsap.fromTo(col, { yPercent: i % 2 ? 6 : -4 }, { yPercent: i % 2 ? -14 : 8, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1.2 } })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} className="rwall" aria-label="Recent reels">
      <div className="rwall__stage" aria-hidden="false">
        <div className="rwall__plane">
          {cols.map((col, c) => (
            <div key={c} className="rwall__col">
              {col.map((item, r) => (
                <button
                  key={`${c}-${r}`}
                  className="rwall__card"
                  data-cursor="play"
                  aria-label={`Play ${item.title}`}
                  onClick={() => openVideo(item)}
                  tabIndex={c === 2 ? 0 : -1}
                >
                  <SmartVideo src={item.src} hue={HUES[item.category]} />
                  <span className="rwall__label mono">{item.title}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="rwall__fade" aria-hidden="true" />
      </div>

      <div className="rwall__copy container">
        <span className="eyebrow">Proof of moment</span>
        <RevealText as="h2" className="h2 rwall__title" text={['Captured while', 'it was *still alive.*']} />
        <p className="muted rwall__sub">Real shoots, edited on the spot and shared the same day. Tap any reel to watch.</p>
        <MagneticButton to="/portfolio" variant="ghost">See all work</MagneticButton>
      </div>
    </section>
  )
}
