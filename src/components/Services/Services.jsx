import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import RevealText from '../RevealText/RevealText'
import SmartImage from '../Media/SmartImage'
import SmartVideo from '../Media/SmartVideo'
import services from '../../data/services'
import './Services.css'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Editorial service index. Each row hides a cinematic media panel that opens
 * through a mask on hover (desktop) and is always visible on touch screens.
 * "Book now" pre-selects the category in the booking form.
 */
export default function Services() {
  const root = useRef(null)
  const navigate = useNavigate()

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.utils.toArray('.svc__row', root.current).forEach((row) => {
      gsap.from(row.querySelectorAll('[data-svc-in]'), {
        yPercent: 100, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, clearProps: 'transform,opacity',
        scrollTrigger: { trigger: row, start: 'top 90%', once: true },
      })
      gsap.from(row.querySelector('.svc__rule'), {
        scaleX: 0, duration: 1.4, ease: 'expo.inOut',
        scrollTrigger: { trigger: row, start: 'top 92%', once: true },
      })
    })
  }, { scope: root })

  const book = (id) => navigate(`/booking?service=${id}`)

  return (
    <section ref={root} className="svc section" id="services" aria-label="Services">
      <div className="container">
        <div className="svc__head">
          <span className="eyebrow">Services</span>
          <RevealText as="h2" className="svc__title h2" text={['Every Moment.', '*Worth Capturing.*']} accent="muted" />
          <p className="svc__intro lead">
            One creator, one phone-first workflow, and edits that are ready before the moment is over.
            Choose what you're celebrating.
          </p>
        </div>

        <ul className="svc__list">
          {services.map((s, i) => (
            <li key={s.id} className="svc__row">
              <span className="svc__rule" aria-hidden="true" />
              <button className="svc__btn" onClick={() => book(s.id)} data-cursor="view" aria-label={`Book ${s.title}`}>
                <span className="svc__media" aria-hidden="true">
                  {s.video ? (
                    <SmartVideo src={s.video} hue={s.hue} />
                  ) : (
                    <SmartImage src={s.image} hue={s.hue} />
                  )}
                  <span className="svc__media-shade" />
                </span>

                <span className="svc__index mono"><span data-svc-in>{pad(i + 1)}</span></span>
                <span className="svc__name">
                  <span className="svc__name-mask"><span data-svc-in className="svc__name-text">{s.title}</span></span>
                </span>
                <span className="svc__desc"><span data-svc-in>{s.description}</span></span>
                <span className="svc__book">
                  <span data-svc-in className="svc__book-inner">
                    Book now <ArrowUpRight size={16} strokeWidth={1.75} />
                  </span>
                </span>
              </button>
            </li>
          ))}
          <li className="svc__row svc__row--end" aria-hidden="true"><span className="svc__rule" /></li>
        </ul>
      </div>
    </section>
  )
}
