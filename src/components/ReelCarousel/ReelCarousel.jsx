import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, animate } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import SmartVideo from '../Media/SmartVideo'
import portfolio, { portfolioCategories } from '../../data/portfolio'
import { useLightbox } from '../../hooks/useLightbox'
import './ReelCarousel.css'

const HUES = { weddings: 352, fashion: 330, events: 18, brands: 220, lifestyle: 30 }

/**
 * Draggable carousel of vertical (9:16) reels with category pills.
 * Uses portrait items from src/data/portfolio.js.
 */
export default function ReelCarousel() {
  const { openVideo } = useLightbox()
  const [cat, setCat] = useState('all')
  const vertical = portfolio.filter((p) => p.orientation === 'portrait')
  const cats = portfolioCategories.filter((c) => c.id === 'all' || vertical.some((p) => p.category === c.id))
  const items = cat === 'all' ? vertical : vertical.filter((p) => p.category === cat)

  const viewport = useRef(null)
  const track = useRef(null)
  const x = useMotionValue(0)
  const [bounds, setBounds] = useState({ left: 0, right: 0 })
  const dragged = useRef(false)

  useEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current) return
      const max = Math.min(0, viewport.current.offsetWidth - track.current.scrollWidth)
      setBounds({ left: max, right: 0 })
      if (x.get() < max) x.set(max)
    }
    measure()
    animate(x, 0, { duration: 0.6, ease: [0.16, 1, 0.3, 1] })
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [cat, x])

  const step = (dir) => {
    const card = track.current?.firstElementChild
    const w = card ? card.offsetWidth + 16 : 300
    const next = Math.max(bounds.left, Math.min(0, x.get() - dir * w * 2))
    animate(x, next, { duration: 0.8, ease: [0.16, 1, 0.3, 1] })
  }

  return (
    <section className="rcar" aria-label="Vertical reels">
      <div className="container rcar__bar">
        <div className="rcar__pills" role="tablist" aria-label="Reel category">
          {cats.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={`rcar__pill ${cat === c.id ? 'is-active' : ''}`} onClick={() => setCat(c.id)}>
              {cat === c.id && <Play size={11} fill="currentColor" strokeWidth={0} />} {c.label}
            </button>
          ))}
        </div>
        <div className="rcar__nav">
          <button onClick={() => step(-1)} aria-label="Previous reels"><ChevronLeft size={18} strokeWidth={1.75} /></button>
          <button onClick={() => step(1)} aria-label="Next reels"><ChevronRight size={18} strokeWidth={1.75} /></button>
        </div>
      </div>

      <div ref={viewport} className="rcar__viewport" data-cursor="drag">
        <motion.ul
          ref={track}
          className="rcar__track"
          style={{ x }}
          drag="x"
          dragConstraints={bounds}
          dragElastic={0.08}
          onDragStart={() => { dragged.current = true }}
          onDragEnd={() => setTimeout(() => { dragged.current = false }, 50)}
        >
          {items.map((item, i) => (
            <li key={item.id} className="rcar__item">
              <button
                className="rcar__card"
                data-cursor="play"
                aria-label={`Play ${item.title}`}
                onClick={() => !dragged.current && openVideo(item)}
              >
                <SmartVideo src={item.src} hue={HUES[item.category]} />
                <span className="rcar__meta">
                  <span className="mono">{String(i + 1).padStart(2, '0')} · {item.category}</span>
                  <strong>{item.title}</strong>
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
