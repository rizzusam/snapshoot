import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import Logo from '../Logo/Logo'
import MagneticButton from '../MagneticButton/MagneticButton'
import { navLinks } from '../../data/navigation'
import siteConfig, { whatsappLink } from '../../data/siteConfig'
import { useIntro } from '../../hooks/useIntro'
import { useLenis, scrollToTarget } from '../../hooks/useLenis'
import './Navbar.css'

const ease = [0.76, 0, 0.24, 1]

export default function Navbar() {
  const { revealed, finished } = useIntro()
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const lenis = useLenis()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const navRef = useRef(null)

  // Slide the navigation in once the intro reveals the page
  useEffect(() => {
    if (!revealed || !navRef.current) return
    const items = navRef.current.querySelectorAll('[data-nav-anim]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(items, { opacity: 1, y: 0 })
      return
    }
    gsap.fromTo(items, { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.05, delay: 0.15 })
  }, [revealed])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname, hash])

  useEffect(() => {
    if (open) { lenis?.stop(); document.body.classList.add('is-locked') }
    else { lenis?.start(); document.body.classList.remove('is-locked') }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  const isActive = ({ to }) =>
    pathname === to || (to !== '/' && pathname.startsWith(`${to}/`))

  const handleClick = (e, link) => {
    if (link.to === '/') return goHome(e)
    setOpen(false)
  }

  const goHome = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    setOpen(false)
    if (pathname !== '/') return // Let React Router open the Home page.
    e.preventDefault()
    if (window.location.hash || window.location.search) navigate('/', { replace: true })
    scrollToTarget(lenis, 0, { force: true })
  }

  return (
    <>
      <header ref={navRef} className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="nav__inner">
          <Link to="/" className="nav__logo" onClick={goHome} aria-label="Snapshoot home">
            <span data-nav-logo className={`nav__logo-img ${finished ? 'is-visible' : ''}`}>
              <Logo height={30} />
            </span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                data-nav-anim
                onClick={(e) => handleClick(e, link)}
                className={`nav__link ${isActive(link) ? 'is-active' : ''}`}
                aria-current={isActive(link) ? 'page' : undefined}
              >
                {link.label}
                {isActive(link) && (
                  <motion.span
                    aria-hidden="true"
                    layoutId="nav-active"
                    className="nav__line"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 37 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="nav__right">
            <span data-nav-anim className="nav__cta">
              <MagneticButton to="/booking" size="sm">Book a Shoot</MagneticButton>
            </span>
            <button
              data-nav-anim
              className="nav__burger"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mmenu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.25, ease } }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.16, ease } }}
            data-lenis-prevent
          >
            <nav className="mmenu__links" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <div className="mmenu__mask" key={link.label}>
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: '0%', transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1], delay: 0.04 + i * 0.018 } }}
                    exit={{ y: '-110%', transition: { duration: 0.12, ease } }}
                  >
                    <Link to={link.to} onClick={(e) => handleClick(e, link)} className={`mmenu__link ${isActive(link) ? 'is-active' : ''}`}>
                      <span className="mmenu__num mono">0{i + 1}</span>
                      {link.label}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              className="mmenu__foot"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <Link to="/booking" className="mmenu__book">
                Book a Shoot <ArrowUpRight size={18} strokeWidth={1.75} />
              </Link>
              <div className="mmenu__social">
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a href={`mailto:${siteConfig.email}`}>Email</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
