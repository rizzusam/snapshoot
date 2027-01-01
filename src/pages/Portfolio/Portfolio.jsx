import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import RevealText from '../../components/RevealText/RevealText'
import SmartVideo from '../../components/Media/SmartVideo'
import SmartImage from '../../components/Media/SmartImage'
import MagneticButton from '../../components/MagneticButton/MagneticButton'
import portfolio, { portfolioCategories } from '../../data/portfolio'
import { useLightbox } from '../../hooks/useLightbox'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './Portfolio.css'

const HUES = { weddings: 352, fashion: 330, events: 18, brands: 220, lifestyle: 30 }

export default function Portfolio() {
  useDocumentMeta('Portfolio', 'Weddings, fashion, events, brand films and premium wedding reels created by Snapshoot creators.')
  const [filter, setFilter] = useState('all')
  const [hover, setHover] = useState(null)
  const { openVideo } = useLightbox()
  const items = filter === 'all' ? portfolio : portfolio.filter((p) => p.category === filter)
  const count = (id) => (id === 'all' ? portfolio.length : portfolio.filter((p) => p.category === id).length)

  return (
    <div className="pf">
      <header className="page-hero container pf__head">
        <span className="eyebrow">Portfolio</span>
        <RevealText as="h1" className="h1 pf__title" immediate text={['Real moments.', '*Real reels.*']} accent="muted" />
        <p className="lead pf__lead">Explore weddings, fashion, live events and brand stories.</p>
      </header>


      <div className="container">
        <h2 className="pf__all-title">All work</h2>
        <LayoutGroup>
          <div className="pf__filters" role="tablist" aria-label="Filter portfolio">
            {portfolioCategories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={filter === c.id}
                className={`pf__filter ${filter === c.id ? 'is-active' : ''}`}
                onClick={() => setFilter(c.id)}
              >
                {filter === c.id && <motion.span layoutId="pf-pill" className="pf__filter-bg" transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />}
                <span className="pf__filter-label">{c.label}</span>
                <sup className="pf__filter-count">{count(c.id)}</sup>
              </button>
            ))}
          </div>

          <motion.ul layout className="pf__grid">
            <AnimatePresence mode="popLayout">
              {items.map((item, i) => (
                <motion.li
                  layout
                  key={item.id}
                  className={`pf__item pf__item--${item.orientation}`}
                  initial={{ opacity: 0, scale: 0.94, clipPath: 'inset(10% 10% 10% 10%)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0, scale: 0.94, clipPath: 'inset(10% 10% 10% 10%)' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 6) * 0.04 }}
                >
                  <button
                    className="pf__card"
                    onClick={() => openVideo({ ...item, playlist: items })}
                    onPointerEnter={() => setHover(item.id)}
                    onPointerLeave={() => setHover(null)}
                    data-cursor={item.type === 'video' ? 'play' : 'view'}
                    aria-label={`Open ${item.title}`}
                  >
                    <div className="pf__media">
                      {item.type === 'video' ? (
                        <SmartVideo src={item.src} active={hover === item.id || undefined} autoPlay hue={HUES[item.category]} />
                      ) : (
                        <SmartImage src={item.src} alt={item.title} hue={HUES[item.category]} />
                      )}
                    </div>
                    <div className="pf__meta">
                      <span className="pf__name">{item.title}</span>
                      <span className="mono">{item.category} · {item.orientation === 'portrait' ? '9:16' : '16:9'}</span>
                    </div>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>

        <div className="pf__cta">
          <p className="h3">Want a reel like these?</p>
          <MagneticButton to="/booking">Book a Shoot</MagneticButton>
        </div>
      </div>
    </div>
  )
}
