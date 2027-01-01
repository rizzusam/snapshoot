import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import RevealText from '../RevealText/RevealText'
import { corePackages, weddingPackages, specialityPackages, selectPackage, detailLabels } from '../../data/pricing'
import './Pricing.css'

const value = (v) => (v === null || v === undefined || v === '' ? 'On request' : v)

/**
 * Home-page pricing summary: the three core experiences as an editorial
 * comparison, with speciality packages and Select linked below.
 * All values come from src/data/pricing.js.
 */
export default function Pricing() {
  const root = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from(root.current.querySelectorAll('.price__col'), {
      y: 80, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12,
      scrollTrigger: { trigger: root.current.querySelector('.price__grid'), start: 'top 82%', once: true },
    })
  }, { scope: root })

  return (
    <section ref={root} id="pricing" className="price section" aria-label="Pricing">
      <div className="container">
        <div className="price__head">
          <span className="eyebrow">Pricing</span>
          <RevealText as="h2" className="price__title h2" text="Choose Your *Shoot.*" />
          <p className="price__note muted">
            Starting prices for every kind of moment. Customise any package with extra reels and
            see your total update instantly.
          </p>
        </div>

        <div className="price__grid">
          {corePackages.map((p, i) => (
            <article key={p.id} className={`price__col ${p.featured ? 'is-featured' : ''}`}>
              <div className="price__top">
                <span className="mono">0{i + 1}</span>
                <h3 className="price__name">{p.name}</h3>
                <p className="price__tagline">{p.tagline}</p>
              </div>
              <div className="price__amount">{p.price ? <><small className="mono">Starting at</small>{p.price}{p.priceUnit && <span className="price__unit"> {p.priceUnit}</span>}</> : 'Get a Quote'}</div>
              <dl className="price__details">
                {Object.entries(detailLabels).map(([key, label]) => (
                  <div key={key} className="price__row">
                    <dt className="mono">{label}</dt>
                    <dd className={p.details[key] == null ? 'is-pending' : ''}>{value(p.details[key])}</dd>
                  </div>
                ))}
              </dl>
              <Link to={`/pricing?package=${p.id}`} className="price__cta">
                <span>{p.price ? `Book ${p.name}` : 'Get a Quote'}</span>
                <ArrowUpRight size={18} strokeWidth={1.75} />
              </Link>
            </article>
          ))}
        </div>

        <div className="price__more">
          <span className="mono">Speciality</span>
          <ul className="price__more-list">
            <li>
              <Link to="/pricing#wedding-packages" className="price__more-link">
                Weddings from {weddingPackages[0].price} <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>
            </li>
            {[...specialityPackages.filter((p) => p.id !== 'wedding'), selectPackage].map((p) => (
              <li key={p.id}>
                <Link to={p.gold ? '/select' : `/pricing?package=${p.id}`} className={`price__more-link ${p.gold ? 'is-gold' : ''}`}>
                  {p.gold ? 'Snapshoot Select' : p.name} <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/pricing" className="price__all">All packages <ArrowUpRight size={16} strokeWidth={1.75} /></Link>
        </div>
      </div>
    </section>
  )
}
