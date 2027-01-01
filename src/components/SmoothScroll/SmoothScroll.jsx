import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './SmoothScroll.css'

gsap.registerPlugin(ScrollTrigger)

const LenisContext = createContext(null)

/** Provides Lenis smooth scrolling, synced with GSAP ScrollTrigger. Disabled for reduced motion. */
export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null)
  const rafRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({
      lerp: 0.095,
      wheelMultiplier: 0.9,
      syncTouch: false,
      autoRaf: false,
      smoothWheel: true,
    })
    instance.on('scroll', ScrollTrigger.update)
    rafRef.current = (time) => instance.raf(time * 1000)
    gsap.ticker.add(rafRef.current)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    return () => {
      gsap.ticker.remove(rafRef.current)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export function useLenis() {
  return useContext(LenisContext)
}

/** Scroll helper that works with or without Lenis. */
export function scrollToTarget(lenis, target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (target !== 0 && !el) return
  const immediate = opts.immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis) {
    lenis.scrollTo(el, {
      offset: opts.offset ?? (target === 0 ? 0 : -80),
      immediate,
      force: opts.force,
      duration: 1.15,
      easing: (t) => t * t * (3 - 2 * t),
    })
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + (opts.offset ?? -80)
    window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
  }
}
