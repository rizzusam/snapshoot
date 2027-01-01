import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Play, ArrowUpRight, MoveHorizontal, X } from 'lucide-react'
import './CustomCursor.css'

// Small icon shown inside the cursor for each data-cursor value
const ICONS = {
  play: <Play size={13} fill="currentColor" strokeWidth={0} style={{ marginLeft: 2 }} />,
  view: <ArrowUpRight size={15} strokeWidth={2} />,
  read: <ArrowUpRight size={15} strokeWidth={2} />,
  drag: <MoveHorizontal size={15} strokeWidth={2} />,
  close: <X size={15} strokeWidth={2} />,
}

/** Fast circular cursor for fine pointers. data-cursor="play|view|drag|close|read" shows a small icon. */
export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [state, setState] = useState({ label: '', hover: false, hidden: true, down: false })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')
    const dx = gsap.quickSetter(dot.current, 'x', 'px')
    const dy = gsap.quickSetter(dot.current, 'y', 'px')
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.16, ease: 'power3.out' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.16, ease: 'power3.out' })

    let last = ''
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      const target = e.target instanceof Element ? e.target : null
      const labelled = target?.closest('[data-cursor]')
      const interactive = target?.closest('a, button, [role="button"], input, select, textarea, label')
      const label = labelled && ICONS[labelled.dataset.cursor] ? labelled.dataset.cursor : ''
      const key = `${label}|${!!interactive}`
      if (key !== last) {
        last = key
        setState((s) => ({ ...s, label, hover: !!interactive && !label, hidden: false }))
      } else {
        setState((s) => (s.hidden ? { ...s, hidden: false } : s))
      }
    }
    const leave = () => setState((s) => ({ ...s, hidden: true }))
    const down = () => setState((s) => ({ ...s, down: true }))
    const up = () => setState((s) => ({ ...s, down: false }))

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [enabled])

  if (!enabled) return null

  const cls = [
    'cursor',
    state.label && 'is-label',
    state.label && `is-${state.label}`,
    state.hover && 'is-hover',
    state.hidden && 'is-hidden',
    state.down && 'is-down',
  ].filter(Boolean).join(' ')

  return (
    <div className={cls} aria-hidden="true">
      <div ref={ring} className="cursor__ring">
        <span className="cursor__label">{ICONS[state.label] || null}</span>
      </div>
      <div ref={dot} className="cursor__dot" />
    </div>
  )
}
