import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion } from 'framer-motion'
import SmartImage from '../Media/SmartImage'
import milestones from '../../data/milestones'
import './Timeline.css'

const label = (m, i) => m.year || String(i + 1).padStart(2, '0')

/**
 * Pinned journey timeline: a curved line with chapter nodes. Scrolling moves
 * the active node along the curve and swaps the chapter card.
 */
export default function Timeline() {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const n = milestones.length

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const path = root.current.querySelector('.tl__path-progress')
      const len = path.getTotalLength()
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: () => `+=${window.innerHeight * (n - 0.4)}`,
          pin: true, scrub: 0.8, refreshPriority: -1,
          onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n * 0.999))),
        },
      }).to(path, { strokeDashoffset: 0, ease: 'none' })
    })
    return () => mm.revert()
  }, { scope: root })

  if (!n) return null
  const m = milestones[active]
  // Node positions along a gentle wave (percentages of the svg box)
  const nodes = milestones.map((_, i) => {
    const x = 8 + (84 * i) / Math.max(1, n - 1)
    const y = 50 + Math.sin((i / Math.max(1, n - 1)) * Math.PI * 2) * 22
    return { x, y }
  })
  const d = nodes.reduce((acc, p, i) => {
    if (i === 0) return `M0 ${p.y} L${p.x} ${p.y}`
    const prev = nodes[i - 1]
    const cx = (prev.x + p.x) / 2
    return `${acc} C${cx} ${prev.y} ${cx} ${p.y} ${p.x} ${p.y}`
  }, '') + ` L100 ${nodes[n - 1].y}`

  return (
    <section ref={root} className="tl" aria-label="Our journey">
      <div className="tl__inner container">
        <div className="tl__head">
          <span className="eyebrow">Journey</span>
          <h2 className="tl__title">Know About <em>Our Journey</em></h2>
        </div>

        <div className="tl__curve" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path className="tl__path" d={d} />
            <path className="tl__path-progress" d={d} />
          </svg>
          {nodes.map((p, i) => (
            <button
              key={i}
              className={`tl__node ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => setActive(i)}
              tabIndex={-1}
            >
              <span className="tl__node-label mono">{label(milestones[i], i)}</span>
            </button>
          ))}
        </div>

        <div className="tl__stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="tl__card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="tl__card-media"><SmartImage src={m.image} hue={[0, 12, 352, 20][active % 4]} /></div>
              <div className="tl__card-body">
                <h3 className="tl__card-title">{m.title}</h3>
                <p className="tl__card-kicker">{m.kicker}</p>
                <p className="tl__card-text">{m.text}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="tl__big" aria-hidden="true">
            <AnimatePresence mode="wait">
              <motion.span key={active} initial={{ y: '100%' }} animate={{ y: '0%' }} exit={{ y: '-100%' }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                {label(m, active)}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / reduced-motion: plain list */}
        <ol className="tl__list">
          {milestones.map((mi, i) => (
            <li key={i}>
              <span className="tl__list-year">{label(mi, i)}</span>
              <h3>{mi.title}</h3>
              <p className="tl__card-kicker">{mi.kicker}</p>
              <p>{mi.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
