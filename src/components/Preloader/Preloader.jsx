import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Logo from '../Logo/Logo'
import siteConfig from '../../data/siteConfig'
import './Preloader.css'

/** Builds a jagged electric arc between two points. */
function arc(x1, y1, x2, y2, segments = 7, jitter = 9) {
  const pts = []
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    const off = i === 0 || i === segments ? 0 : (Math.random() - 0.5) * jitter * 2
    const nx = -(y2 - y1)
    const ny = x2 - x1
    const len = Math.hypot(nx, ny) || 1
    pts.push(`${(x1 + (x2 - x1) * t + (nx / len) * off).toFixed(1)},${(y1 + (y2 - y1) * t + (ny / len) * off).toFixed(1)}`)
  }
  return pts.join(' ')
}

const pad = (n) => String(n).padStart(2, '0')

/**
 * Cinematic camera intro (≈3s):
 * grain → focus brackets + REC → autofocus converge + scan line → masked logo reveal
 * → electric pulse on the bolt → shutter flash + zoom → logo flies into the navbar.
 */
export default function Preloader({ onReveal, onComplete }) {
  const root = useRef(null)
  const logoWrap = useRef(null)
  const arcsRef = useRef(null)
  const tlRef = useRef(null)
  const [frames, setFrames] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    const id = setInterval(() => setFrames((f) => f + 1), 1000 / 24)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(root)
    let sparkId = null

    const finish = () => {
      if (done.current) return
      done.current = true
      clearInterval(sparkId)
      onComplete()
    }

    const sparks = () => {
      const svg = arcsRef.current
      if (!svg) return
      const lines = svg.querySelectorAll('polyline')
      lines.forEach((l, i) => {
        const a = (Math.PI * 2 * i) / lines.length + Math.random() * 0.8
        const r1 = 6 + Math.random() * 6
        const r2 = 22 + Math.random() * 22
        l.setAttribute('points', arc(50 + Math.cos(a) * r1, 50 + Math.sin(a) * r1, 50 + Math.cos(a) * r2, 50 + Math.sin(a) * r2, 6, 4))
        l.style.opacity = Math.random() > 0.35 ? 1 : 0
      })
    }

    const flyToNav = () => {
      const target = document.querySelector('[data-nav-logo]')
      const el = logoWrap.current
      if (!target || !el) return null
      const t = target.getBoundingClientRect()
      const c = el.getBoundingClientRect()
      if (!t.width || !c.width) return null
      return {
        x: t.left + t.width / 2 - (c.left + c.width / 2),
        y: t.top + t.height / 2 - (c.top + c.height / 2),
        scale: t.height / c.height,
      }
    }

    const ctx = gsap.context(() => {
      if (reduced) {
        const tl = gsap.timeline({ onComplete: finish })
        tl.set(q('.pre__logo-mask'), { clipPath: 'inset(0% 0% 0% 0%)' })
          .fromTo(q('.pre__logo-wrap'), { opacity: 0 }, { opacity: 1, duration: 0.4 })
          .add(() => onReveal(), '+=0.4')
          .to(root.current, { opacity: 0, duration: 0.4 })
        tlRef.current = tl
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: finish })
      tlRef.current = tl
      const vw = window.innerWidth
      const vh = window.innerHeight
      const mobile = vw < 600
      const lockW = mobile ? vw * 0.84 : Math.min(vw * 0.62, 520)
      const lockH = mobile ? vw * 0.34 : Math.min(vw * 0.3, 200)

      // 0.0 – 0.5 : black, grain, brackets fade in wide, REC appears
      tl.set(q('.pre__bracket'), { opacity: 0 })
        .set(q('.pre__brackets'), { width: vw * 0.78, height: vh * 0.62 })
        .to(q('.pre__bracket'), { opacity: 1, duration: 0.35, stagger: 0.04, ease: 'power2.out' }, 0.1)
        .fromTo(q('.pre__hud'), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0.15)

        // 0.5 – 1.2 : autofocus — brackets converge, hunt, lock. Scan line sweeps.
        .to(q('.pre__brackets'), { width: lockW, height: lockH, duration: 0.5, ease: 'power4.inOut' }, 0.5)
        .to(q('.pre__brackets'), { width: lockW * 1.08, height: lockH * 1.12, duration: 0.1, ease: 'power1.inOut' }, 1.0)
        .to(q('.pre__brackets'), { width: lockW, height: lockH, duration: 0.1, ease: 'power1.inOut' }, 1.1)
        .to(q('.pre__bracket'), { borderColor: 'rgba(255,36,36,0.95)', duration: 0.08 }, 1.15)
        .fromTo(q('.pre__scan'), { top: '0%', opacity: 1 }, { top: '100%', duration: 0.7, ease: 'power2.inOut', immediateRender: false }, 0.5)
        .to(q('.pre__scan'), { opacity: 0, duration: 0.15 }, 1.15)
        .to(q('.pre__af'), { opacity: 1, duration: 0.05 }, 1.15)

        // 1.15 – 1.35 : the energy appears first, exactly where the bolt sits in the logo
        .add(() => { sparks(); sparkId = setInterval(sparks, 45) }, 1.15)
        .fromTo(q('.pre__arcs'), { opacity: 0 }, { opacity: 1, duration: 0.05, immediateRender: false }, 1.15)
        .fromTo(q('.pre__glow'), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.1, duration: 0.22, ease: 'power2.out', immediateRender: false }, 1.15)

        // 1.3 – 2.0 : the original logo builds outward from the bolt (two-sided mask reveal)
        .fromTo(q('.pre__logo-mask'),
          { clipPath: `inset(0% ${100 - bolt.x}% 0% ${bolt.x}%)` },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.inOut' }, 1.3)
        .fromTo(q('.pre__logo-wrap'), { scale: 1.08 }, { scale: 1, duration: 1.1, ease: 'expo.out' }, 1.3)
        .fromTo(q('.pre__wipe--l'), { left: `${bolt.x}%`, opacity: 1 }, { left: '0%', duration: 0.7, ease: 'expo.inOut', immediateRender: false }, 1.3)
        .fromTo(q('.pre__wipe--r'), { left: `${bolt.x}%`, opacity: 1 }, { left: '100%', duration: 0.7, ease: 'expo.inOut', immediateRender: false }, 1.3)
        .to(q('.pre__wipe'), { opacity: 0, duration: 0.12 }, 1.95)
        .to(q('.pre__bracket'), { borderColor: 'rgba(245,245,245,0.55)', duration: 0.3 }, 1.3)

        // 1.75 – 2.15 : second electric pulse once the logo is whole
        .to(q('.pre__glow'), { opacity: 1, scale: 1.25, duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 3 }, 1.75)
        .to(q('.pre__logo-img'), { filter: 'drop-shadow(0 0 14px rgba(255,36,36,0.85))', duration: 0.06, yoyo: true, repeat: 5, ease: 'none' }, 1.8)
        .add(() => clearInterval(sparkId), 2.15)
        .to(q('.pre__arcs'), { opacity: 0, duration: 0.1 }, 2.12)
        .to(q('.pre__glow'), { opacity: 0, duration: 0.18 }, 2.12)

        // 2.0 – 2.5 : shutter + exposure flash + zoom
        .to(q('.pre__blade'), { scaleY: 1, duration: 0.12, ease: 'power4.in' }, 2.15)
        .to(q('.pre__blade'), { scaleY: 0, duration: 0.22, ease: 'power3.out' }, 2.28)
        .fromTo(q('.pre__flash'), { opacity: 0 }, { opacity: 0.85, duration: 0.05, ease: 'none' }, 2.27)
        .to(q('.pre__flash'), { opacity: 0, duration: 0.35, ease: 'power2.out' }, 2.32)
        .to(q('.pre__brackets'), { opacity: 0, width: lockW * 1.3, height: lockH * 1.3, duration: 0.45, ease: 'expo.out' }, 2.28)
        .to(q('.pre__hud'), { opacity: 0, duration: 0.3 }, 2.28)

        // 2.5 – 3.0 : reveal homepage, logo flies into the navbar
        .add(() => onReveal(), 2.45)
        .to(q('.pre__bg'), { opacity: 0, duration: 0.55, ease: 'power2.inOut' }, 2.45)
        .add(() => {
          const f = flyToNav()
          if (f) gsap.to(logoWrap.current, { x: f.x, y: f.y, scale: f.scale, duration: 0.6, ease: 'expo.inOut' })
          else gsap.to(logoWrap.current, { opacity: 0, duration: 0.4 })
        }, 2.4)
        .to({}, { duration: 0.62 })
    }, root)

    return () => {
      clearInterval(sparkId)
      ctx.revert()
    }
  }, [onReveal, onComplete])

  const skip = () => {
    if (done.current) return
    tlRef.current?.kill()
    onReveal()
    gsap.to(root.current, { opacity: 0, duration: 0.35, onComplete: () => { done.current = true; onComplete() } })
  }

  const s = Math.floor(frames / 24)
  const tc = `00:00:${pad(s)}:${pad(frames % 24)}`
  const bolt = siteConfig.logoBoltPosition

  return (
    <div ref={root} className="pre" role="status" aria-label="Loading Snapshoot">
      <div className="pre__bg" />
      <div className="pre__grain" aria-hidden="true" />

      <div className="pre__hud" aria-hidden="true">
        <div className="pre__hud-tl">
          <span className="pre__rec-dot" /> REC
        </div>
        <div className="pre__hud-tr">{tc}</div>
        <div className="pre__hud-bl">4K · 24 FPS · ISO 400</div>
        <div className="pre__hud-br">f/1.8 · 1/50</div>
      </div>

      <div className="pre__scan" aria-hidden="true" />

      <div className="pre__brackets" aria-hidden="true">
        <span className="pre__bracket pre__bracket--tl" />
        <span className="pre__bracket pre__bracket--tr" />
        <span className="pre__bracket pre__bracket--bl" />
        <span className="pre__bracket pre__bracket--br" />
        <span className="pre__af">AF · LOCK</span>
      </div>

      <div ref={logoWrap} className="pre__logo-wrap">
        <div className="pre__logo-mask">
          <Logo className="pre__logo-img" height={88} />
        </div>
        <span className="pre__wipe pre__wipe--l" aria-hidden="true" />
        <span className="pre__wipe pre__wipe--r" aria-hidden="true" />
        <div className="pre__bolt" style={{ left: `${bolt.x}%`, top: `${bolt.y}%` }} aria-hidden="true">
          <span className="pre__glow" />
          <svg ref={arcsRef} className="pre__arcs" viewBox="0 0 100 100" preserveAspectRatio="none">
            {Array.from({ length: 7 }).map((_, i) => <polyline key={i} points="50,50 50,50" />)}
          </svg>
        </div>
      </div>

      <span className="pre__blade pre__blade--top" aria-hidden="true" />
      <span className="pre__blade pre__blade--bottom" aria-hidden="true" />
      <div className="pre__flash" aria-hidden="true" />

      <button className="pre__skip" onClick={skip}>Skip intro</button>
    </div>
  )
}
