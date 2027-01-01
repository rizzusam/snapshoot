import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Play } from 'lucide-react'
import SmartVideo from '../Media/SmartVideo'
import MagneticButton from '../MagneticButton/MagneticButton'
import HeroPhone from '../HeroPhone/HeroPhone'
import useMagnetic from '../../hooks/useMagnetic'
import { useIntro } from '../../hooks/useIntro'
import { useLightbox } from '../../hooks/useLightbox'
import siteConfig from '../../data/siteConfig'
import reels from '../../data/reels'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const WORDS = ['Capture', 'Shoot', 'Edit', 'Deliver']
const CLIP_MS = 7000
const pad = (n) => String(n).padStart(2, '0')

/** Rotating word with masked vertical transitions and a smoothly animated width (no layout jumps). */
function RotatingWord({ run }) {
  const wrap = useRef(null)
  const measure = useRef(null)
  const index = useRef(0)

  useLayoutEffect(() => {
    const fit = () => {
      const w = measure.current?.children[index.current]?.getBoundingClientRect().width
      if (w && wrap.current) wrap.current.style.width = `${w}px`
    }
    fit()
    document.fonts?.ready.then(fit)
  }, [])

  useEffect(() => {
    if (!run) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const words = wrap.current.querySelectorAll('.rot__word')
    gsap.set(words, { y: 0, opacity: 1, yPercent: (i) => (i === index.current ? 0 : 110) })

    const widths = () => Array.from(measure.current.children).map((c) => c.getBoundingClientRect().width)
    const id = setInterval(() => {
      const cur = index.current
      const next = (cur + 1) % WORDS.length
      index.current = next
      const ws = widths()
      gsap.timeline({ defaults: { ease: 'expo.inOut', duration: 0.9 } })
        .to(words[cur], { y: 0, yPercent: -110 }, 0)
        .fromTo(words[next], { y: 0, yPercent: 110 }, { y: 0, yPercent: 0 }, 0)
        .to(wrap.current, { width: ws[next], duration: 0.9 }, 0)
    }, 2400)

    const onResize = () => { wrap.current.style.width = `${widths()[index.current]}px` }
    window.addEventListener('resize', onResize)
    return () => { clearInterval(id); window.removeEventListener('resize', onResize) }
  }, [run])

  return (
    <span className="rot">
      <span className="sr-only">Capture</span>
      <span ref={wrap} className="rot__window" aria-hidden="true">
        {WORDS.map((w) => <span key={w} className="rot__word">{w}</span>)}
      </span>
      <span ref={measure} className="rot__measure" aria-hidden="true">
        {WORDS.map((w) => <span key={w}>{w}</span>)}
      </span>
    </span>
  )
}

function ShowreelCircle({ onClick }) {
  const ref = useMagnetic(0.4)
  return (
    <button ref={ref} className="hero__circle" onClick={onClick} aria-label="Watch showreel" data-cursor="play">
      <svg viewBox="0 0 120 120" className="hero__circle-text" aria-hidden="true">
        <defs>
          <path id="hero-circle-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          <textPath href="#hero-circle-path" startOffset="0">
            Watch the showreel · Watch the showreel ·
          </textPath>
        </text>
      </svg>
      <span className="hero__circle-core">
        <Play size={16} strokeWidth={0} fill="currentColor" />
      </span>
    </button>
  )
}

export default function Hero() {
  const { revealed } = useIntro()
  const { openVideo } = useLightbox()
  const root = useRef(null)
  const tcRef = useRef(null)
  const [clip, setClip] = useState(0)
  const videos = siteConfig.heroVideos

  const openShowreel = () => openVideo({ ...reels[0], title: 'Snapshoot Showreel', category: 'Showreel' })

  // Running timecode (24 fps), written directly to the DOM to avoid re-renders
  useEffect(() => {
    const start = performance.now()
    let raf
    const tick = (t) => {
      const total = Math.floor(((t - start) / 1000) * 24)
      const f = total % 24
      const s = Math.floor(total / 24)
      if (tcRef.current) tcRef.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Cinematic clip rotation
  useEffect(() => {
    if (videos.length < 2) return
    const id = setInterval(() => setClip((c) => (c + 1) % videos.length), CLIP_MS)
    return () => clearInterval(id)
  }, [videos.length])

  // Intro reveal: lines rise through their masks, UI fades in progressively
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    gsap.set(q('.hero__line-inner'), { y: 0, yPercent: 110 })
    gsap.set(q('[data-hero-fade]'), { opacity: 0, y: 24 })
    gsap.set(q('.hero__media-inner'), { scale: 1.18 })
    if (!revealed) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.to(q('.hero__media-inner'), { scale: 1.06, duration: 2.4, ease: 'expo.out' }, 0)
      .to(q('.hero__line-inner'), { y: 0, yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.1)
      .to(q('[data-hero-fade]'), { opacity: 1, y: 0, duration: 1.1, stagger: 0.07 }, 0.5)
  }, { scope: root, dependencies: [revealed] })

  // Signature scroll: UI lifts away, the video shrinks into a floating frame, the statement appears behind it
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()
    mm.add(
      { desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)', mobile: '(max-width: 899px) and (prefers-reduced-motion: no-preference)' },
      (ctx) => {
        const { desktop } = ctx.conditions
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=130%', scrub: 0.8, pin: true, anticipatePin: 1, refreshPriority: 3 },
        })
        tl.to(q('.hero__ui'), { yPercent: -22, opacity: 0, duration: 0.45 }, 0)
          .fromTo(q('.hero__media'),
            { clipPath: 'inset(0% 0% 0% 0%)' },
            { clipPath: desktop ? 'inset(27% 21% 24% 21%)' : 'inset(31% 5% 31% 5%)', duration: 1, ease: 'power2.inOut' }, 0)
          .to(q('.hero__media-inner'), { scale: 1, duration: 1, ease: 'power2.inOut' }, 0)
          .to(q('.hero__shade'), { opacity: 0.15, duration: 1 }, 0)
          .fromTo(q('.hero__statement-word'), { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, stagger: 0.08, duration: 0.4, ease: 'power3.out' }, 0.45)
          .fromTo(q('.hero__frame-ui'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.85)
      },
    )
    // Mouse parallax (desktop, fine pointer)
    mm.add('(min-width: 900px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const mx = gsap.quickTo(q('.hero__parallax'), 'x', { duration: 1.4, ease: 'power3.out' })
      const my = gsap.quickTo(q('.hero__parallax'), 'y', { duration: 1.4, ease: 'power3.out' })
      const ry = gsap.quickTo(q('.hphone__float'), 'rotationY', { duration: 1.6, ease: 'power3.out' })
      const rx = gsap.quickTo(q('.hphone__float'), 'rotationX', { duration: 1.6, ease: 'power3.out' })
      gsap.set(q('.hphone__float'), { rotationY: -14, rotationX: 4, rotationZ: 3 })
      const move = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        mx(nx * -24)
        my(ny * -16)
        ry(-14 + nx * 16)
        rx(4 - ny * 10)
      }
      window.addEventListener('pointermove', move)
      return () => window.removeEventListener('pointermove', move)
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} className="hero" aria-label="Snapshoot — Life happens. We capture it.">
      {/* Statement revealed behind the shrinking frame */}
      <div className="hero__statement" aria-hidden="true">
        <p className="hero__statement-line hero__statement-line--top">
          <span className="hero__statement-word">Shoot</span> <span className="hero__statement-word">Now.</span>
        </p>
        <p className="hero__statement-line hero__statement-line--bottom">
          <span className="hero__statement-word">Share</span> <span className="hero__statement-word hero__statement-word--red">Faster.</span>
        </p>
      </div>

      <div className="hero__media">
        <div className="hero__parallax">
          <div className="hero__media-inner">
            {videos.map((src, i) => (
              <SmartVideo
                key={src}
                src={src}
                className={`hero__video ${i === clip ? 'is-active' : ''}`}
                active={i === clip}
                hue={[0, 352, 12, 340][i % 4]}
              />
            ))}
          </div>
        </div>
        <div className="hero__shade" />
        <div className="hero__warm" aria-hidden="true" />
        <button className="hero__frame-hit" onClick={openShowreel} aria-label="Play showreel" data-cursor="play" tabIndex={-1} />
        <div className="hero__frame-ui" aria-hidden="true">
          <span className="mono">Showreel</span>
          <span className="mono">Play ▶</span>
        </div>
      </div>

      <div className="hero__ui">
        {/* Viewfinder */}
        <div className="hero__viewfinder" aria-hidden="true" data-hero-fade>
          <span /><span /><span /><span />
          <i className="hero__crosshair" />
        </div>

        <div className="hero__hud hero__hud--tl mono" data-hero-fade aria-hidden="true">
          <span>Clip {pad(clip + 1)}/{pad(videos.length)}</span>
          <span className="hero__clipbar">
            {videos.map((v, i) => (
              <i key={v} className={i === clip ? 'is-active' : i < clip ? 'is-done' : ''} style={{ '--dur': `${CLIP_MS}ms` }} />
            ))}
          </span>
        </div>
        <div className="hero__hud hero__hud--tr mono" data-hero-fade aria-hidden="true">
          <span className="hero__rec"><i /> REC</span>
          <span ref={tcRef} className="hero__tc">00:00:00:00</span>
        </div>

        <div className="hero__content container">
          <h1 className="hero__title" aria-label="Life happens. We capture it.">
            <span className="hero__line"><span className="hero__line-inner">Life Happens.</span></span>
            <span className="hero__line">
              <span className="hero__line-inner">
                We <RotatingWord run={revealed} /> It.
              </span>
            </span>
          </h1>

          <div className="hero__meta">
            <p className="hero__sub" data-hero-fade>
              From real moments to ready-to-share reels.
              <br /> Shot and edited in minutes.
            </p>
            <div className="hero__ctas" data-hero-fade>
              <MagneticButton to="/booking">Book a Shoot</MagneticButton>
              <MagneticButton variant="ghost" to="/pricing">View Packages</MagneticButton>
            </div>
          </div>
        </div>

        <div className="hero__scroll" data-hero-fade aria-hidden="true">
          <span className="hero__scroll-line"><i /></span>
          <span className="mono">Scroll</span>
        </div>

        <HeroPhone onPlay={openShowreel}>
          <div className="hero__circle-wrap">
            <ShowreelCircle onClick={openShowreel} />
          </div>
        </HeroPhone>
      </div>
    </section>
  )
}
