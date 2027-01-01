import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Logo from '../Logo/Logo'
import MagneticButton from '../MagneticButton/MagneticButton'
import siteConfig, { whatsappLink } from '../../data/siteConfig'
import { footerLinks } from '../../data/navigation'
import { useLenis, scrollToTarget } from '../../hooks/useLenis'
import './Footer.css'

export default function Footer() {
  const root = useRef(null)
  const lenis = useLenis()
  const year = new Date().getFullYear()

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(q('.ft__line-inner'), {
        yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.12,
        scrollTrigger: { trigger: q('.ft__title')[0], start: 'top 85%', once: true },
      })
      gsap.fromTo(q('.ft__wordmark'), { yPercent: 40, opacity: 0.2 }, {
        yPercent: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: q('.ft__wordmark-wrap')[0], start: 'top bottom', end: 'bottom bottom', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <footer ref={root} className="ft" aria-label="Footer">
      <div className="ft__glow" aria-hidden="true" />
      <div className="ft__glow ft__glow--b" aria-hidden="true" />

      <div className="container ft__inner">
        <div className="ft__cta">
          <h2 className="ft__title">
            <span className="ft__line"><span className="ft__line-inner">Let's Shoot</span></span>
            <span className="ft__line"><span className="ft__line-inner">Something <span className="text-red">Amazing.</span></span></span>
          </h2>
          <div className="ft__cta-side">
            <p className="muted">Tell us the date, the place and the moment. We'll bring the creator.</p>
            <MagneticButton to="/booking" size="lg">Book a Shoot</MagneticButton>
          </div>
        </div>

        <div className="ft__grid">
          <div className="ft__brand">
            <Link to="/" aria-label="Snapshoot home"><Logo height={30} /></Link>
            <p className="muted ft__tag">On-demand creators. Professional edits. Reels ready in minutes.</p>
          </div>

          <nav className="ft__col" aria-label="Quick links">
            <span className="mono">Quick links</span>
            <ul>
              {footerLinks.map((l) => (
                <li key={l.label}><Link to={l.to} className="ft__link">{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="ft__col">
            <span className="mono">Connect</span>
            <ul>
              <li><a className="ft__link" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14} /></a></li>
              <li><a className="ft__link" href={whatsappLink(`Hi ${siteConfig.brand}!`)} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14} /></a></li>
              <li><a className="ft__link" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            </ul>
          </div>

          <div className="ft__col">
            <span className="mono">Legal</span>
            <ul>
              <li><Link className="ft__link" to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="ft__link" to="/terms">Terms and Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="ft__bottom">
          <span className="mono">© {year} {siteConfig.brand}. All rights reserved.</span>
          <button className="ft__top mono" onClick={() => scrollToTarget(lenis, 0)}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <div className="ft__wordmark-wrap" aria-hidden="true">
        <div className="ft__wordmark">
          <Logo className="ft__wordmark-logo" height={200} alt="" />
        </div>
      </div>
    </footer>
  )
}
