import { lazy, Suspense, useLayoutEffect, useCallback, useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Preloader from './components/Preloader/Preloader'
import LogoIntro from './components/LogoIntro/LogoIntro'
import siteConfig from './data/siteConfig'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import CustomCursor from './components/CustomCursor/CustomCursor'
import FloatingBook from './components/FloatingBook/FloatingBook'
import WhatsAppWidget from './components/WhatsAppWidget/WhatsAppWidget'
import AmbientGlow from './components/AmbientGlow/AmbientGlow'
import VideoLightbox from './components/VideoLightbox/VideoLightbox'
import PageTransition from './components/PageTransition/PageTransition'
import Home from './pages/Home/Home'
import { IntroContext } from './hooks/useIntro'
import { LightboxContext } from './hooks/useLightbox'
import { useLenis } from './hooks/useLenis'
import './App.css'

import HowItWorksPage from './pages/HowItWorks/HowItWorksPage'
import Portfolio from './pages/Portfolio/Portfolio'
import Select from './pages/Select/Select'
import Blogs from './pages/Blogs/Blogs'
const BlogPost = lazy(() => import('./pages/Blogs/BlogPost'))
import OurStory from './pages/OurStory/OurStory'
import Booking from './pages/Booking/Booking'
const Legal = lazy(() => import('./pages/Legal/Legal'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))
import PricingPage from './pages/Pricing/PricingPage'
import Creators from './pages/Creators/Creators'
const AppPage = lazy(() => import('./pages/AppPage/AppPage'))

const INTRO_KEY = 'snapshoot:intro-played'

const introAlreadyPlayed = () => {
  try { return sessionStorage.getItem(INTRO_KEY) === '1' } catch { return false }
}

function Page({ children, footer = true }) {
  return (
    <PageTransition>
      <main id="main" className="page">{children}</main>
      {footer && <Footer />}
    </PageTransition>
  )
}

export default function App() {
  const location = useLocation()
  const lenis = useLenis()
  // The logo video intro plays on every fresh page load; the fallback camera intro plays once per session
  const [playIntro] = useState(() => Boolean(siteConfig.introVideo) || !introAlreadyPlayed())
  const [revealed, setRevealed] = useState(!playIntro)
  const [finished, setFinished] = useState(!playIntro)
  const closeVideo = useCallback(() => setVideo(null), [])
  const [video, setVideo] = useState(null)
  const [useVideoIntro, setUseVideoIntro] = useState(() => Boolean(siteConfig.introVideo) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const onIntroFallback = useCallback(() => setUseVideoIntro(false), [])

  const onReveal = useCallback(() => setRevealed(true), [])
  const onComplete = useCallback(() => {
    setRevealed(true)
    setFinished(true)
    try { sessionStorage.setItem(INTRO_KEY, '1') } catch { /* private mode */ }
  }, [])

  // Lock scrolling while the intro plays
  useEffect(() => {
    if (finished) { lenis?.start(); document.body.classList.remove('is-locked'); return }
    lenis?.stop()
    document.body.classList.add('is-locked')
  }, [finished, lenis])

  // Recalculate scroll animations once fonts and the new page have settled
  useEffect(() => {
    const t = setTimeout(() => { ScrollTrigger.sort(); ScrollTrigger.refresh() }, 900)
    return () => clearTimeout(t)
  }, [location.pathname])
  useEffect(() => { document.fonts?.ready.then(() => { ScrollTrigger.sort(); ScrollTrigger.refresh() }) }, [])

  const intro = useMemo(() => ({ revealed, finished }), [revealed, finished])
  const lightbox = useMemo(() => ({ openVideo: setVideo }), [])

  useLayoutEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    setVideo(null)
  }, [location.pathname, lenis])

  return (
    <IntroContext.Provider value={intro}>
      <LightboxContext.Provider value={lightbox}>
        <a href="#main" className="skip-link">Skip to content</a>
        {!finished && (useVideoIntro
          ? <LogoIntro onReveal={onReveal} onComplete={onComplete} onFallback={onIntroFallback} />
          : <Preloader onReveal={onReveal} onComplete={onComplete} />)}
        <AmbientGlow />
        <CustomCursor />
        <Navbar />

          <Suspense fallback={<div className="route-loading" />} key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Page footer={false}><Home /></Page>} />
              <Route path="/how-it-works" element={<Page><HowItWorksPage /></Page>} />
              <Route path="/portfolio" element={<Page><Portfolio /></Page>} />
              <Route path="/select" element={<Page><Select /></Page>} />
              <Route path="/blogs" element={<Page><Blogs /></Page>} />
              <Route path="/blogs/:slug" element={<Page><BlogPost /></Page>} />
              <Route path="/our-story" element={<Page><OurStory /></Page>} />
              <Route path="/booking" element={<Page><Booking /></Page>} />
              <Route path="/pricing" element={<Page footer={false}><PricingPage /></Page>} />
              <Route path="/creators" element={<Page><Creators /></Page>} />
              <Route path="/app" element={<Page><AppPage /></Page>} />
              <Route path="/privacy-policy" element={<Page><Legal type="privacy" /></Page>} />
              <Route path="/terms" element={<Page><Legal type="terms" /></Page>} />
              <Route path="*" element={<Page><NotFound /></Page>} />
            </Routes>
          </Suspense>

        {location.pathname !== '/pricing' && <><FloatingBook /><WhatsAppWidget /></>}
        <VideoLightbox item={video} onClose={closeVideo} onChange={setVideo} />
        <div className="grain" aria-hidden="true" />
      </LightboxContext.Provider>
    </IntroContext.Provider>
  )
}
