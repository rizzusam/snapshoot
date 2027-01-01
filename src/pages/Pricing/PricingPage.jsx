import { useEffect, useRef, useState } from 'react'
import { useSearchParams, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Pause, Play, Clock, Heart, Check, ArrowUpRight, Plus, Minus } from 'lucide-react'
import RevealText from '../../components/RevealText/RevealText'
import SmartImage from '../../components/Media/SmartImage'
import BookingForm from '../../components/BookingForm/BookingForm'
import MagneticButton from '../../components/MagneticButton/MagneticButton'
import { corePackages, weddingPackages, allPackages, detailLabels, priceSuffix, priceLabel, reelOption, packageTotal, formatINR } from '../../data/pricing'
import { whatsappLink } from '../../data/siteConfig'
import { useLenis, scrollToTarget } from '../../hooks/useLenis'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useIntro } from '../../hooks/useIntro'
import './PricingPage.css'

const HUES = { hourly: 0, 'half-day': 12, 'full-day': 352, wedding: 345, corporate: 220, creators: 18 }
const value = (v) => (v === null || v === undefined || v === '' ? 'On request' : v)

function ReelStepper({ pkg, count, onChange }) {
  const opt = reelOption(pkg)
  const max = 50
  return (
    <div className="pp-stepper" role="group" aria-label={`${opt.label} for ${pkg.name}`}>
      <span className="pp-stepper__label mono">{opt.label}</span>
      <div className="pp-stepper__ctrl">
        <button type="button" onClick={() => onChange(Math.max(opt.min, count - 1))} disabled={count <= opt.min} aria-label={`Remove a reel`}><Minus size={16} strokeWidth={2} /></button>
        <output className="pp-stepper__count" aria-live="polite">{count}</output>
        <button type="button" onClick={() => onChange(Math.min(max, count + 1))} disabled={count >= max} aria-label={`Add a reel`}><Plus size={16} strokeWidth={2} /></button>
      </div>
    </div>
  )
}

function PricingPlan({ pkg, active, onEnquire }) {
  return (
    <article className={`pp-plan ${pkg.featured ? 'is-featured' : ''} ${active ? 'is-active' : ''}`} data-pp-card>
      {pkg.featured && <span className="pp-plan__badge mono">{pkg.group === "wedding" ? "Most complete" : "Featured"}</span>}
      <span className="pp-plan__kicker mono">{pkg.kicker || pkg.details.duration}</span>
      <h3 className="pp-plan__name">{pkg.name}</h3>
      <p className="pp-plan__tag">{pkg.tagline}</p>
      <div className="pp-plan__price">
        <span className="pp-plan__from mono">Starting at</span>
        <span className="pp-plan__amount">{pkg.price}</span>
        {pkg.priceUnit && <small>{pkg.priceUnit}</small>}
        {priceSuffix && <span className="pp-plan__suffix">{priceSuffix}</span>}
      </div>
      <span className="pp-plan__label mono">What's included</span>
      <ul className="pp-plan__list">
        {pkg.inclusions.map((inc) => <li key={inc}><Check size={16} strokeWidth={2} />{inc}</li>)}
      </ul>
      <button className="pp-plan__cta" onClick={() => onEnquire(pkg.id)}>
        View details <ArrowUpRight size={16} strokeWidth={1.75} />
      </button>
    </article>
  )
}

const samples = ['Weddings', 'Events', 'Brands']

function ShootPreview() {
  const [shot, setShot] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setShot((shot + 1) % samples.length), 4200)
    return () => clearTimeout(timer)
  }, [playing, shot])

  return (
    <div className="pp-shot" role="group" aria-label="Shoot previews" data-playing={playing}>
      {samples.map((label, index) => (
        <div key={label} aria-hidden="true" className={shot === index ? 'pp-frame current' : 'pp-frame'} />
      ))}
      <div className="pp-caption">
        <span className="mono">0{shot + 1} / 03</span>
        <span>{samples[shot]}</span>
        <button type="button" aria-label={playing ? 'Pause photos' : 'Play photos'} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </div>
    </div>
  )
}

export default function PricingPage() {
  useDocumentMeta('Pricing', 'Hourly, half-day, full-day and speciality shoot packages from Snapshoot. Get a quote and book on WhatsApp.')
  const [params] = useSearchParams()
  const lenis = useLenis()
  const root = useRef(null)
  const { hash } = useLocation()
  const initial = allPackages.find((p) => p.id === params.get('package') && !p.gold)?.id || (hash === '#wedding-packages' ? 'wedding-basic' : 'half-day')
  const [group, setGroup] = useState(() => {
    if (initial.startsWith('wedding')) return 'wedding'
    return params.has('package') || hash ? 'instant' : null
  })
  const [active, setActive] = useState(initial)
  const pkg = allPackages.find((p) => p.id === active)
  // Reels chosen by the client for the selected package (resets when the package changes)
  const [reels, setReels] = useState(() => reelOption(allPackages.find((p) => p.id === initial)).min)
  useEffect(() => { setReels(reelOption(pkg).min) }, [pkg])
  const opt = reelOption(pkg)
  const total = packageTotal(pkg, reels)
  const customised = reels > opt.min

  const choose = next => {
    if (next !== group) {
      setGroup(next)
      setActive(next === 'wedding' ? weddingPackages[0].id : corePackages[0].id)
      setReels(next === 'wedding' ? 0 : 1)
    }
    requestAnimationFrame(() => {
      lenis?.resize()
      scrollToTarget(lenis, '#package-options', { offset: -98 })
    })
  }

  const select = (id) => {
    setActive(id)
    setTimeout(() => scrollToTarget(lenis, '#package-details', { offset: -100 }), 50)
  }
  // Scroll to a #section link once the intro has finished and scrolling is unlocked
  const { finished } = useIntro()
  useEffect(() => {
    if (!hash || !finished) return
    const t = setTimeout(() => scrollToTarget(lenis, hash, { offset: -100 }), 700)
    return () => clearTimeout(t)
  }, [hash, lenis, finished])

  const toForm = () => scrollToTarget(lenis, '#enquire', { offset: -100 })

  return (
    <div ref={root} className="pp">
      <header className="page-hero container pp__head">
        <div className="pp__copy">
          <span className="eyebrow">Pricing</span>
          <RevealText as="h1" className="h1" immediate text={['Choose', 'your *shoot.*']} />
          <p className="lead">Compare prices, shoot times and what’s included.</p>
        </div>
        <ShootPreview />
      </header>

      <div className="container" id="package-options">
        <div className="pp-switch" role="group" aria-label="Package options">
          <button aria-pressed={group === 'instant'} onClick={() => choose('instant')}>
            <Clock size={20}/> Instant Package
          </button>
          <button aria-pressed={group === 'wedding'} onClick={() => choose('wedding')}>
            <Heart size={20}/> Wedding Package
          </button>
        </div>
      </div>
      {group && <>
        <section className="container pp__section" id={group + '-packages'} aria-label={group + ' prices'}>
          <div className="pp-grid pp-grid--plans" key={group}>
            {(group === 'instant' ? corePackages : weddingPackages).map(plan =>
              <PricingPlan key={plan.id} pkg={plan} active={active === plan.id} onEnquire={select} />
            )}
          </div>
        </section>

      <section id="package-details" className="container pp__details-wrap" aria-live="polite" aria-label="Package details">
        <AnimatePresence mode="wait">
          <motion.div
            key={pkg.id}
            className="pp-details"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pp-details__main">
              <span className="mono">{pkg.group === 'core' ? 'Instant Package' : pkg.group === 'wedding' ? `Wedding · ${pkg.kicker}` : 'Speciality'}</span>
              <h3 className="pp-details__name">{pkg.name}</h3>
              <p className="pp-details__tag">{pkg.tagline}</p>

              <span className="mono pp-details__label">What's included</span>
              <ul className="pp-details__list">
                {pkg.inclusions.map((inc) => (
                  <li key={inc}><span className="pp-details__check"><Check size={12} strokeWidth={2.5} /></span>{inc}</li>
                ))}
              </ul>

              <dl className="pp-details__dl">
                {Object.entries(detailLabels).map(([k, label]) => (
                  <div key={k}><dt className="mono">{label}</dt><dd className={pkg.details[k] == null ? 'is-pending' : ''}>{value(pkg.details[k])}</dd></div>
                ))}
              </dl>
              <p className="pp-details__note">Final inclusions and pricing may vary with event size, location and requirements.</p>
            </div>
            <div className="pp-details__media">
              <SmartImage src={pkg.image} hue={HUES[pkg.id]} />
            </div>

            <div className="pp-details__bar">
              <div className="pp-details__sum">
                <span className="mono">{customised ? 'Your total' : 'Starting at'}</span>
                <span className="pp-details__price">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={total ?? 'quote'}
                      className="pp-details__num"
                      initial={{ y: '60%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-60%', opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {total ? formatINR(total) : 'Get a Quote'}
                    </motion.span>
                  </AnimatePresence>
                  {pkg.priceUnit && !customised ? <small> {pkg.priceUnit}</small> : null}
                  {total && priceSuffix ? <small> {priceSuffix}</small> : null}
                </span>
                {customised && (
                  <span className="pp-details__extra">
                    <Check size={13} strokeWidth={2.5} />
                    {opt.perReel ? `${reels} reels` : `Includes ${reels} extra reel${reels > 1 ? 's' : ''}`}
                  </span>
                )}
              </div>
              <div className="pp-details__actions">
                {total && <ReelStepper pkg={pkg} count={reels} onChange={setReels} />}
                <MagneticButton onClick={toForm}>Book Now</MagneticButton>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      </>}
      {group && <section id="enquire" className="container pp__form" aria-labelledby="enquire-title">
        <div className="pp__form-side">
          <span className="eyebrow">Book</span>
          <h2 id="enquire-title" className="pp__h2">Send your enquiry</h2>
          <p className="muted">Your selected package is already filled in. Add your date, venue and contact details, and we'll reply on WhatsApp.</p>
          <p className="pp__q">Got questions? <a href={whatsappLink('Hi Snapshoot! I have a question about pricing.')} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a></p>
        </div>
        <div className="pp__form-main">
          <BookingForm presetPackage={active} reels={total ? reels : null} total={total} />
        </div>
      </section>}
    </div>
  )
}
