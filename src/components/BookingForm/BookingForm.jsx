import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, MessageCircle, Mail, AlertCircle } from 'lucide-react'
import services from '../../data/services'
import pricing, { reelOption, formatINR } from '../../data/pricing'
import siteConfig, { isWhatsappConfigured, whatsappLink } from '../../data/siteConfig'
import './BookingForm.css'

const STEPS = ['Service', 'Date & Time', 'Location', 'Contact', 'Review']

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const formatDate = (iso) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
}

function validate(step, v) {
  const e = {}
  if (step === 0) {
    if (!v.category) e.category = 'Choose what you would like to shoot.'
  }
  if (step === 1) {
    if (!v.date) e.date = 'Pick your event date.'
    else if (v.date < todayISO()) e.date = 'Please choose a date from today onwards.'
    if (!v.time) e.time = 'Add an approximate start time.'
  }
  if (step === 2) {
    if (!v.city.trim()) e.city = 'Which city is the shoot in?'
    if (!v.venue.trim()) e.venue = 'Add the venue or area.'
  }
  if (step === 3) {
    if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (!/^\+?[0-9\s-]{8,16}$/.test(v.phone.trim())) e.phone = 'Enter a valid mobile number.'
    if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  }
  return e
}

function Field({ label, error, children, hint, htmlFor }) {
  return (
    <div className={`bf__field ${error ? 'has-error' : ''}`}>
      <label className="bf__label mono" htmlFor={htmlFor}>{label}</label>
      {children}
      <AnimatePresence>
        {error ? (
          <motion.span key="e" className="bf__error" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.span>
        ) : hint ? (
          <span className="bf__hint">{hint}</span>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

/**
 * Multi-step booking ENQUIRY. There is no backend: the final step opens WhatsApp
 * (number from src/data/siteConfig.js) with the details pre-filled, or email as a fallback.
 * No confirmation is shown, because nothing is booked until the team replies.
 */
export default function BookingForm({ presetPackage, reels = null, total = null }) {
  const [params] = useSearchParams()
  const initialService = services.find((s) => s.id === params.get('service'))?.id
    || pricing.find((p) => p.id === (presetPackage || params.get('package')))?.service || ''
  const initialPackage = pricing.find((p) => p.id === (presetPackage || params.get('package')))?.id || ''

  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [values, setValues] = useState({
    category: initialService, pkg: initialPackage, date: '', time: '',
    city: '', venue: '', name: '', phone: '', email: '', notes: '',
  })

  // Keep the package (and its matching service) in sync when chosen elsewhere on the page
  useEffect(() => {
    if (!presetPackage) return
    const pkg = pricing.find((p) => p.id === presetPackage)
    if (!pkg) return
    setValues((v) => ({ ...v, pkg: pkg.id, category: pkg.service || v.category }))
  }, [presetPackage])

  const set = (k) => (e) => {
    const val = e?.target ? e.target.value : e
    setValues((v) => ({ ...v, [k]: val }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const go = (to) => {
    if (to > step) {
      for (let s = step; s < to; s++) {
        const e = validate(s, values)
        if (Object.keys(e).length) {
          setErrors(e)
          if (s !== step) { setDir(-1); setStep(s) }
          return
        }
      }
    }
    setErrors({})
    setDir(to > step ? 1 : -1)
    setStep(to)
  }

  const serviceTitle = services.find((s) => s.id === values.category)?.title || ''
  const pkgObj = pricing.find((p) => p.id === values.pkg)
  const packageName = pkgObj ? `${pkgObj.group === 'wedding' ? 'Wedding ' : ''}${pkgObj.name}${pkgObj.kicker ? ` (${pkgObj.kicker})` : ''}${pkgObj.price ? ` · from ${pkgObj.price}${pkgObj.priceUnit ? ` ${pkgObj.priceUnit}` : ''}` : ''}` : 'Not sure yet'

  // Reels and total chosen on the pricing page (only when they belong to the selected package)
  const showCustom = total != null && reels != null && pkgObj && pkgObj.id === presetPackage
  const reelText = showCustom ? `${reels}` : null
  const reelLabel = pkgObj ? reelOption(pkgObj).label : 'Reels'
  const totalText = showCustom ? formatINR(total) : null

  const message = useMemo(() => [
    `Hello ${siteConfig.brand}! I'd like to enquire about a shoot.`,
    '',
    `Shoot category: ${serviceTitle}`,
    `Preferred package: ${packageName}`,
    reelText !== null ? `${reelLabel}: ${reelText}` : null,
    totalText ? `Estimated total: ${totalText}` : null,
    `Event date: ${formatDate(values.date)}`,
    `Event time: ${values.time}`,
    `City: ${values.city}`,
    `Venue: ${values.venue}`,
    '',
    `Name: ${values.name}`,
    `Mobile: ${values.phone}`,
    values.email ? `Email: ${values.email}` : null,
    values.notes ? `\nAdditional requirements: ${values.notes}` : null,
  ].filter((l) => l !== null).join('\n'), [values, serviceTitle, packageName, reelText, reelLabel, totalText])

  const waReady = isWhatsappConfigured()
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Shoot enquiry — ${serviceTitle}`)}&body=${encodeURIComponent(message)}`

  const progress = step / (STEPS.length - 1)

  const variants = {
    enter: (d) => ({ opacity: 0, x: d * 60, filter: 'blur(4px)' }),
    center: { opacity: 1, x: 0, filter: 'blur(0px)' },
    exit: (d) => ({ opacity: 0, x: d * -60, filter: 'blur(4px)' }),
  }

  return (
    <div className="bf">
      {/* Progress */}
      <div className="bf__progress" aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}>
        <div className="bf__bar"><motion.span className="bf__bar-fill" animate={{ scaleX: progress }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} /></div>
        <ol className="bf__steps">
          {STEPS.map((label, i) => (
            <li key={label} className={`${i === step ? 'is-current' : ''} ${i < step ? 'is-done' : ''}`}>
              <button type="button" onClick={() => i < step && go(i)} disabled={i > step} aria-current={i === step ? 'step' : undefined}>
                <span className="bf__step-num">{i < step ? <Check size={12} strokeWidth={2.5} /> : i + 1}</span>
                <span className="bf__step-label">{label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <form className="bf__form" onSubmit={(e) => { e.preventDefault(); if (step < 4) go(step + 1) }} noValidate>
        <div className="bf__stage">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="bf__panel"
            >
              <h3 className="bf__q">
                {['What are we shooting?', 'When is it happening?', 'Where should we be?', 'How do we reach you?', 'Review your enquiry'][step]}
              </h3>

              {step === 0 && (
                <>
                  <fieldset className="bf__choices" aria-invalid={!!errors.category}>
                    <legend className="sr-only">Shoot category</legend>
                    {services.map((s) => (
                      <label key={s.id} className={`bf__choice ${values.category === s.id ? 'is-on' : ''}`}>
                        <input type="radio" name="category" value={s.id} checked={values.category === s.id} onChange={set('category')} />
                        <span className="bf__choice-dot" aria-hidden="true" />
                        {s.title}
                      </label>
                    ))}
                  </fieldset>
                  {errors.category && <span className="bf__error" role="alert">{errors.category}</span>}

                  <div className="bf__sub">
                    <span className="bf__label mono">Preferred package (optional)</span>
                    <div className="bf__pills">
                      {[{ id: '', name: 'Not sure yet' }, ...pricing].map((p) => (
                        <button type="button" key={p.id || 'none'} className={`bf__pill ${values.pkg === p.id ? 'is-on' : ''} ${p.gold ? 'is-gold' : ''}`} onClick={() => set('pkg')(p.id)} aria-pressed={values.pkg === p.id}>
                          {p.group === 'wedding' ? `Wedding ${p.name}` : p.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 1 && (
                <div className="bf__grid">
                  <Field label="Event date" error={errors.date} htmlFor="bf-date">
                    <input id="bf-date" type="date" min={todayISO()} value={values.date} onChange={set('date')} className="bf__input" />
                  </Field>
                  <Field label="Event time" error={errors.time} htmlFor="bf-time" hint="Approximate start time is fine.">
                    <input id="bf-time" type="time" value={values.time} onChange={set('time')} className="bf__input" />
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div className="bf__grid">
                  <Field label="City" error={errors.city} htmlFor="bf-city">
                    <input id="bf-city" type="text" autoComplete="address-level2" placeholder="e.g. Hyderabad" value={values.city} onChange={set('city')} className="bf__input" />
                  </Field>
                  <Field label="Venue" error={errors.venue} htmlFor="bf-venue">
                    <input id="bf-venue" type="text" placeholder="Venue name or area" value={values.venue} onChange={set('venue')} className="bf__input" />
                  </Field>
                  <div className="bf__full">
                    <Field label="Additional requirements (optional)" htmlFor="bf-notes">
                      <textarea id="bf-notes" rows={3} placeholder="Number of reels, references, special moments, timings…" value={values.notes} onChange={set('notes')} className="bf__input bf__textarea" />
                    </Field>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bf__grid">
                  <div className="bf__full">
                    <Field label="Full name" error={errors.name} htmlFor="bf-name">
                      <input id="bf-name" type="text" autoComplete="name" value={values.name} onChange={set('name')} className="bf__input" />
                    </Field>
                  </div>
                  <Field label="Mobile number" error={errors.phone} htmlFor="bf-phone">
                    <input id="bf-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={values.phone} onChange={set('phone')} className="bf__input" />
                  </Field>
                  <Field label="Email address (optional)" error={errors.email} htmlFor="bf-email">
                    <input id="bf-email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set('email')} className="bf__input" />
                  </Field>
                </div>
              )}

              {step === 4 && (
                <div className="bf__review">
                  <dl className="bf__summary">
                    {[
                      ['Shoot category', serviceTitle, 0],
                      ['Preferred package', packageName, 0],
                      ...(reelText !== null ? [[reelLabel, reelText, 0], ['Estimated total', totalText, 0]] : []),
                      ['Event date', formatDate(values.date), 1],
                      ['Event time', values.time, 1],
                      ['City', values.city, 2],
                      ['Venue', values.venue, 2],
                      ['Full name', values.name, 3],
                      ['Mobile number', values.phone, 3],
                      ['Email address', values.email || '—', 3],
                      ['Additional requirements', values.notes || '—', 2],
                    ].map(([k, val, s]) => (
                      <div key={k} className="bf__sum-row">
                        <dt className="mono">{k}</dt>
                        <dd>{val}</dd>
                        <button type="button" className="bf__edit" onClick={() => go(s)}>Edit</button>
                      </div>
                    ))}
                  </dl>

                  <div className="bf__send">
                    <p className="bf__disclaimer">
                      This sends an enquiry, not a confirmed booking. Our team will reply to confirm availability and share a quote.
                    </p>
                    {!waReady && (
                      <p className="bf__warn"><AlertCircle size={16} strokeWidth={1.75} /> WhatsApp number not configured yet — set <code>whatsappNumber</code> in <code>src/data/siteConfig.js</code>.</p>
                    )}
                    <div className="bf__send-btns">
                      <a
                        className={`bf__wa ${!waReady ? 'is-disabled' : ''}`}
                        href={waReady ? whatsappLink(message) : undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-disabled={!waReady}
                        onClick={(e) => { if (!waReady) e.preventDefault(); else setSent(true) }}
                      >
                        <MessageCircle size={18} strokeWidth={1.75} /> Send enquiry on WhatsApp
                      </a>
                      <a className="bf__mail" href={mailto} onClick={() => setSent(true)}>
                        <Mail size={16} strokeWidth={1.75} /> Or send by email
                      </a>
                    </div>
                    {sent && (
                      <p className="bf__after" role="status">
                        Your message has been prepared in WhatsApp or your email app. Please press send there — we'll reply to confirm.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="bf__nav">
          <button type="button" className="bf__back" onClick={() => go(step - 1)} disabled={step === 0}>
            <ArrowLeft size={16} strokeWidth={1.75} /> Back
          </button>
          <span className="mono bf__count">{String(step + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}</span>
          {step < 4 && (
            <button type="submit" className="bf__next">
              Continue <ArrowRight size={16} strokeWidth={1.75} />
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
