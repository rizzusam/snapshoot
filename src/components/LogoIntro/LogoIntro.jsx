import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import siteConfig from '../../data/siteConfig'
import './LogoIntro.css'
import { asset } from '../../utils/asset'

/**
 * Plays the brand's animated logo video as the site intro, then opens onto the page.
 * Calls onFallback() if the video can't load or autoplay is blocked, so the
 * built-in camera intro can play instead.
 */
export default function LogoIntro({ onReveal, onComplete, onFallback }) {
  const root = useRef(null)
  const video = useRef(null)
  const done = useRef(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const v = video.current
    if (!v) return
    let watchdog

    const finish = () => {
      if (done.current) return
      done.current = true
      clearTimeout(watchdog)
      onReveal?.()
      // Crisp exit: the logo never scales or blurs. The black panel lifts away
      // like a shutter, so the logo stays pixel-sharp until it leaves the screen.
      v.pause()
      gsap.timeline({ onComplete: () => onComplete?.() })
        .to(root.current.querySelector('.intro-v__skip'), { opacity: 0, duration: 0.1 }, 0)
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'expo.inOut' }, 0)
    }

    const fail = () => { if (!done.current) { done.current = true; clearTimeout(watchdog); onFallback?.() } }

    // Cut to the site shortly after the logo is complete (siteConfig.introEndAt)
    const endAt = () => Math.min(siteConfig.introEndAt || Infinity, (v.duration || Infinity) - 0.05)
    let raf
    const tick = () => {
      if (done.current) return
      if (v.currentTime >= endAt()) { finish(); return }
      raf = requestAnimationFrame(tick)
    }
    const onTime = () => { if (v.currentTime >= endAt()) finish() }
    v.addEventListener('playing', () => { raf = requestAnimationFrame(tick) }, { once: true })

    v.addEventListener('timeupdate', onTime)
    v.addEventListener('ended', finish)
    v.addEventListener('error', fail)
    v.addEventListener('playing', () => setReady(true), { once: true })

    const p = v.play()
    if (p?.catch) p.catch(fail)
    // Never trap the visitor: if nothing starts within 3.5s, fall back
    watchdog = setTimeout(() => { if (v.paused || v.readyState < 3) fail() }, 3500)

    root.current.__skip = finish
    return () => {
      clearTimeout(watchdog)
      cancelAnimationFrame(raf)
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('ended', finish)
      v.removeEventListener('error', fail)
    }
  }, [onReveal, onComplete, onFallback])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') root.current?.__skip?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div ref={root} className={`intro-v ${ready ? 'is-ready' : ''}`} role="presentation">
      <video
        ref={video}
        className="intro-v__video"
        src={asset(siteConfig.introVideo)}
        muted
        playsInline
        autoPlay
        preload="auto"
        aria-label="Snapshoot logo animation"
      />
      <button className="intro-v__skip mono" onClick={() => root.current?.__skip?.()}>Skip intro</button>
    </div>
  )
}
