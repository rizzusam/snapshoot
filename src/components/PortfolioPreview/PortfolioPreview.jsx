import { useLayoutEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import portfolio from '../../data/portfolioData'
import SmartVideo from '../Media/SmartVideo'
import MagneticButton from '../MagneticButton/MagneticButton'
import { useLightbox } from '../../hooks/useLightbox'
import useReducedMotion from '../../hooks/useReducedMotion'
import './PortfolioPreview.css'

const items = portfolio.slice(0, 6)

export default function PortfolioPreview() {
  const { openVideo } = useLightbox()
  const track = useRef(null)
  const motion = useRef({ offset: 0, drag: null, moved: false, hover: false })
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(reduced)

  useLayoutEffect(() => {
    const row = track.current
    const state = motion.current
    const cards = Array.from(row.children)
    let step, frame, last, visible = false
    const render = () => {
      const width = step * cards.length
      state.offset = ((state.offset % width) + width) % width
      cards.forEach((card, i) => {
        const x = ((i * step - state.offset + step + width) % width) - step
        card.style.transform = 'translate3d(' + x + 'px,0,0)'
      })
    }
    const resize = () => {
      step = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap)
      state.step = step
      render()
    }
    const tick = now => {
      if (!paused && !state.hover && !state.drag && !document.body.classList.contains('is-locked')) {
        state.offset += Math.min(50, now - (last || now)) * 0.038
        render()
      }
      last = now
      if (visible) frame = requestAnimationFrame(tick)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(row)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(tick)
    })
    io.observe(row)
    state.render = render
    return () => { observer.disconnect(); io.disconnect(); cancelAnimationFrame(frame) }
  }, [paused])

  const state = motion.current
  return <section className="work-preview" aria-label="Our Work">
    <div className="container work-head">
      <div><h2 className="h2">Our Work<span>.</span></h2>
        <p>Moments we captured. Stories we created.</p></div>
      <button aria-label={paused ? 'Start scrolling' : 'Pause scrolling'} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={17}/> : <Pause size={17}/>}
      </button>
    </div>
    <div className="work-strip" ref={track}
      onPointerEnter={e => { state.hover = e.pointerType === 'mouse' }}
      onPointerLeave={() => { state.hover = false }}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return
        state.drag = { x: e.clientX, start: state.offset }
        state.moved = false
        e.target.closest('button')?.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e => {
        if (!state.drag || !e.isPrimary) return
        const delta = state.drag.x - e.clientX
        if (Math.abs(delta) > 5) state.moved = true
        if (state.moved) { state.offset = state.drag.start + delta; state.render() }
      }}
      onLostPointerCapture={() => { state.drag = null }}
      onPointerUp={() => { state.drag = null }}
      onPointerCancel={() => { state.drag = null }}>
      {items.map((item, i) => <button className="work-tile" key={item.id}
        aria-label={'Play ' + item.title}
        onFocus={e => {
          if (!state.drag && e.target.matches(':focus-visible')) {
            setPaused(true)
            track.current.scrollLeft = 0
            state.offset = i * state.step
            state.render()
          }
        }}
        onClick={e => { if (!e.detail || !state.moved) openVideo({ ...item, playlist: items }) }}>
        <SmartVideo src={item.src} label={item.title} autoPlay={!reduced}/>
        <span className="work-caption"><Play size={15} fill="currentColor"/>{item.title}</span>
      </button>)}
    </div>
    <MagneticButton to="/portfolio">See Full Portfolio</MagneticButton>
  </section>
}
