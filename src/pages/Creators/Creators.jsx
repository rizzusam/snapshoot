import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Send } from 'lucide-react'
import RevealText from '../../components/RevealText/RevealText'
import MagneticButton from '../../components/MagneticButton/MagneticButton'
import SmartVideo from '../../components/Media/SmartVideo'
import Marquee from '../../components/Marquee/Marquee'
import { creatorBenefits, creatorSteps, creatorDevices, creatorExperience } from '../../data/creators'
import siteConfig, { whatsappLink, isWhatsappConfigured } from '../../data/siteConfig'
import { useLenis, scrollToTarget } from '../../hooks/useLenis'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import '../../components/BookingForm/BookingForm.css'
import './Creators.css'
import videos from '../../data/videos'

const empty = { name: '', phone: '', city: '', link: '', device: '', experience: '', note: '' }

export default function Creators() {
  useDocumentMeta('Become a Creator', 'Join Snapshoot as a creator. Shoot real moments, edit on the spot and grow with a team that values craft.')
  const root = useRef(null)
  const lenis = useLenis()
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [active, setActive] = useState(0)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.cr-benefit', root.current).forEach((el, i) => {
        gsap.from(el, { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) } })
      })
      gsap.from('.cr-step', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.cr-steps', start: 'top 80%', once: true } })
    })
    return () => mm.revert()
  }, { scope: root })

  const set = (k) => (e) => { setV((s) => ({ ...s, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })) }
  const validate = () => {
    const er = {}
    if (!v.name.trim()) er.name = 'Please enter your name'
    if (!/^[+\d][\d\s-]{7,}$/.test(v.phone.trim())) er.phone = 'Please enter a valid phone number'
    if (!v.city.trim()) er.city = 'Please enter your city'
    if (!v.link.trim()) er.link = 'Share a link to your work (Instagram, Drive, YouTube…)'
    setErrors(er)
    return !Object.keys(er).length
  }
  const message = () => [
    `Hi ${siteConfig.brand}! I'd like to become a Snapshoot creator.`,
    '',
    `Name: ${v.name}`, `Phone: ${v.phone}`, `City: ${v.city}`, `Work samples: ${v.link}`,
    `Shoots on: ${v.device || 'Not specified'}`, `Experience: ${v.experience || 'Not specified'}`,
    v.note ? `About me: ${v.note}` : '',
  ].filter(Boolean).join('\n')

  const sendWhatsapp = () => { if (validate()) window.open(whatsappLink(message()), '_blank', 'noopener') }
  const sendEmail = () => { if (validate()) window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Creator application')}&body=${encodeURIComponent(message())}` }

  const field = (k, label, props = {}) => (
    <label className={`bf__field ${errors[k] ? 'has-error' : ''}`}>
      <span className="bf__label mono">{label}</span>
      <input className="bf__input" value={v[k]} onChange={set(k)} {...props} />
      {errors[k] && <span className="bf__error">{errors[k]}</span>}
    </label>
  )
  const select = (k, label, options) => (
    <label className="bf__field">
      <span className="bf__label mono">{label}</span>
      <select className="bf__input" value={v[k]} onChange={set(k)}>
        <option value="">Select</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  )

  return (
    <div ref={root} className="cr">
      <header className="page-hero container cr__head">
        <span className="eyebrow">Become a Creator</span>
        <RevealText as="h1" className="h1 cr__title" immediate text={['Create.', 'Earn. *Grow.*']} />
        <p className="lead">Turn your creative passion into meaningful work. Shoot real moments, edit on the spot and grow with a team that values craft.</p>
        <div className="cr__ctas">
          <MagneticButton onClick={() => scrollToTarget(lenis, '#apply', { offset: -100 })}>Apply now</MagneticButton>
          <MagneticButton variant="ghost" icon={null} onClick={() => scrollToTarget(lenis, '#why', { offset: -100 })}>Why Snapshoot</MagneticButton>
        </div>
      </header>

      <div className="cr__tape" aria-hidden="true">
        <Marquee items={['SHOOT REAL MOMENTS', 'EDIT ON THE SPOT', 'GROW YOUR CRAFT']} speed={32} />
      </div>

      <section id="why" className="container cr-why" aria-labelledby="why-title">
        <div className="cr-why__list">
          <span className="mono">Benefits</span>
          <h2 id="why-title" className="cr__h2">Why become a<br /><span className="text-red">Snapshoot creator?</span></h2>
          <ol>
            {creatorBenefits.map((b, i) => (
              <li key={b.title} className={`cr-benefit ${active === i ? 'is-active' : ''}`}>
                <span className="cr-benefit__n mono">({String(i + 1).padStart(2, '0')})</span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="cr-why__visual" aria-hidden="true">
          <div className="cr-phone">
            <span className="cr-phone__screen">
              <SmartVideo src={videos.creator} hue={4} />
              <span className="cr-phone__rec mono"><i /> REC · 00:00:{String(12 + active * 7).padStart(2, '0')}</span>
              <span className="cr-phone__cap">{creatorBenefits[active].title}</span>
            </span>
          </div>
        </div>
      </section>

      <section className="container cr-steps" aria-labelledby="steps-title">
        <h2 id="steps-title" className="cr__h2">How to join</h2>
        <ol className="cr-steps__grid">
          {creatorSteps.map((s, i) => (
            <li key={s.title} className="cr-step">
              <span className="cr-step__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="apply" className="container cr-apply" aria-labelledby="apply-title">
        <div className="cr-apply__side">
          <span className="eyebrow">Apply</span>
          <h2 id="apply-title" className="cr__h2">Tell us about you</h2>
          <p className="muted">Your application opens as a ready-to-send message. We'll review your work and get back to you.</p>
        </div>
        <form className="cr-apply__form" onSubmit={(e) => { e.preventDefault(); isWhatsappConfigured() ? sendWhatsapp() : sendEmail() }} noValidate>
          <div className="cr-apply__grid">
            {field('name', 'Full name', { autoComplete: 'name' })}
            {field('phone', 'Phone / WhatsApp', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
            {field('city', 'City', { autoComplete: 'address-level2' })}
            {field('link', 'Link to your work', { type: 'url', placeholder: 'instagram.com/yourhandle' })}
            {select('device', 'You shoot on', creatorDevices)}
            {select('experience', 'Experience', creatorExperience)}
          </div>
          <label className="bf__field">
            <span className="bf__label mono">About you (optional)</span>
            <textarea className="bf__input" rows={4} value={v.note} onChange={set('note')} />
          </label>
          {!isWhatsappConfigured() && <p className="bf__warn">WhatsApp number isn't configured yet, so applications open in your email app.</p>}
          <div className="cr-apply__actions">
            <button type="submit" className="cr-apply__send" disabled={false}>
              <Send size={16} strokeWidth={1.75} /> {isWhatsappConfigured() ? 'Send on WhatsApp' : 'Send by email'}
            </button>
            {isWhatsappConfigured() && (
              <button type="button" className="cr-apply__alt" onClick={sendEmail}>Email instead <ArrowUpRight size={15} strokeWidth={1.75} /></button>
            )}
          </div>
        </form>
      </section>
    </div>
  )
}
