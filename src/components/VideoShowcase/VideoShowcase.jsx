import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SmartVideo from '../Media/SmartVideo'
import RevealText from '../RevealText/RevealText'
import { useLightbox } from '../../hooks/useLightbox'
import reels from '../../data/reels'
import './VideoShowcase.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const pad = (n) => String(n).padStart(2, '0')
const ENTRY = [
  { y: 140, x: 0 },
  { y: -140, x: 0 },
  { y: 110, x: 60 },
  { y: -110, x: 60 },
]

/**
 * Immersive reel showcase.
 * Desktop: pinned horizontal scroll — each film enters from a different direction,
 * expands as it reaches the centre and recedes as it leaves.
 * Mobile: native swipe carousel with scroll-snap.
 * Supports 16:9 landscape and 9:16 vertical reels.
 */
export default function VideoShowcase({ items = reels }) {
  const root = useRef(null)
  const track = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [current, setCurrent] = useState(0)
  const { openVideo } = useLightbox()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current
      const cards = gsap.utils.toArray('.vs__card', el)
      const distance = () => el.scrollWidth - window.innerWidth
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current.querySelector('.vs__pin'),
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.9,
          refreshPriority: 2,
          invalidateOnRefresh: true,
          onUpdate: (self) => setCurrent(Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)))),
        },
      })
      gsap.set(root.current.querySelector('.vs__progress-fill'), { scaleX: 0 })
      gsap.to(root.current.querySelector('.vs__progress-fill'), {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: root.current.querySelector('.vs__pin'), start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true, refreshPriority: 2 },
      })

      cards.forEach((card, i) => {
        const frame = card.querySelector('.vs__frame')
        const media = card.querySelector('.vs__media')
        const from = ENTRY[i % ENTRY.length]
        if (i > 0) {
          gsap.fromTo(frame,
            { y: from.y, x: from.x, scale: 0.78, clipPath: 'inset(12% 8% 12% 8%)' },
            {
              y: 0, x: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out',
              scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 100%', end: 'center 55%', scrub: true },
            })
        }
        gsap.fromTo(media, { scale: 1.25 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
        if (i < cards.length - 1) {
          gsap.to(frame, {
            scale: 0.86, opacity: 0.35, ease: 'power1.in',
            scrollTrigger: { trigger: card, containerAnimation: tween, start: 'center 40%', end: 'right left', scrub: true },
          })
        }
      })
    })

    // Mobile + reduced-motion: simple staggered entrance
    mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) return
      gsap.from(gsap.utils.toArray('.vs__card', track.current), {
        y: 60, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: track.current, start: 'top 85%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: root, dependencies: [items.length] })

  const onMobileScroll = (e) => {
    const el = e.currentTarget
    const cards = el.querySelectorAll('.vs__card')
    if (!cards.length) return
    const center = el.scrollLeft + el.clientWidth / 2
    let best = 0
    let dist = Infinity
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center)
      if (d < dist) { dist = d; best = i }
    })
    setCurrent(best)
  }

  return (
    <section ref={root} className="vs" id="reels" aria-label="Showreel">
      <div className="vs__pin">
        <div className="vs__head container">
          <span className="eyebrow">Selected reels</span>
          <RevealText as="h2" className="vs__title h2" text={['Moments,', '*made to move.*']} accent="muted" />
          <div className="vs__aside">
            <p className="muted">Real shoots, edited on the spot. Scroll through a few of our favourite reels.</p>
            <Link to="/portfolio" className="vs__all">
              <span>Full portfolio</span> <ArrowUpRight size={16} strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        <div ref={track} className="vs__track" onScroll={onMobileScroll} data-lenis-prevent-touch>
          {items.map((item, i) => (
            <article
              key={item.id}
              className={`vs__card vs__card--${item.orientation || 'landscape'} ${hovered === item.id ? 'is-hover' : ''}`}
            >
              <button
                className="vs__frame"
                onClick={() => openVideo(item)}
                onPointerEnter={() => setHovered(item.id)}
                onPointerLeave={() => setHovered(null)}
                data-cursor="play"
                aria-label={`Play ${item.title}`}
              >
                <div className="vs__media">
                  <SmartVideo src={item.src} poster={item.poster} hue={[0, 352, 12, 340][i % 4]} />
                </div>
                <span className="vs__corner vs__corner--tl" aria-hidden="true" />
                <span className="vs__corner vs__corner--br" aria-hidden="true" />
              </button>
              <div className="vs__meta">
                <span className="mono">{pad(i + 1)}</span>
                <h3 className="vs__name">{item.title}</h3>
                <span className="mono vs__cat">{item.category} · {item.orientation === 'portrait' ? '9:16' : '16:9'}</span>
              </div>
            </article>
          ))}
          <div className="vs__end" aria-hidden="true" />
        </div>

        <div className="vs__foot container" aria-hidden="true">
          <span className="mono vs__count">{pad(current + 1)} / {pad(items.length)}</span>
          <span className="vs__progress"><i className="vs__progress-fill" /></span>
          <span className="mono vs__hint">Swipe</span>
        </div>
      </div>
    </section>
  )
}
