import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import RevealText from '../../components/RevealText/RevealText'
import Marquee from '../../components/Marquee/Marquee'
import siteConfig, { whatsappLink, isWhatsappConfigured } from '../../data/siteConfig'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './AppPage.css'

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!target) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [target])
  if (!target) return null
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor(diff / 36e5) % 24,
    minutes: Math.floor(diff / 6e4) % 60,
    seconds: Math.floor(diff / 1e3) % 60,
  }
}

/** Snapshoot mobile app — coming soon. Countdown appears when siteConfig.appLaunchDate is set. */
export default function AppPage() {
  useDocumentMeta('Mobile App', 'The Snapshoot app is coming soon. Book creators and receive your reels from your phone.')
  const t = useCountdown(siteConfig.appLaunchDate)
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')

  const notify = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr('Please enter a valid email'); return }
    const body = `Hi ${siteConfig.brand}! Please let me know when the Snapshoot app launches.\n\nEmail: ${email}`
    if (isWhatsappConfigured()) window.open(whatsappLink(body), '_blank', 'noopener')
    else window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Notify me: Snapshoot app')}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="app-pg">
      <section className="app-pg__hero container">
        <span className="eyebrow">Mobile App</span>
        <RevealText as="h1" className="app-pg__title" immediate text={['Coming *soon.*']} />
        <p className="lead app-pg__lead">Book a creator, follow your shoot and receive your reels, all from your phone.</p>

        {t && (
          <div className="app-pg__count" role="timer" aria-label="Time until launch">
            {Object.entries(t).map(([k, val]) => (
              <div key={k} className="app-pg__unit">
                <span className="app-pg__num">{String(val).padStart(2, '0')}</span>
                <span className="mono">{k}</span>
              </div>
            ))}
          </div>
        )}

        <form className="app-pg__form" onSubmit={notify} noValidate>
          <input
            type="email" className="app-pg__input" placeholder="Your email" autoComplete="email"
            value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} aria-label="Email address" aria-invalid={!!err}
          />
          <button type="submit" className="app-pg__btn">Notify me <ArrowUpRight size={16} strokeWidth={1.75} /></button>
        </form>
        {err ? <p className="app-pg__err">{err}</p> : <p className="app-pg__hint mono">Opens a ready-to-send message</p>}
      </section>

      <div className="app-pg__tapes" aria-hidden="true">
        <div className="app-pg__tape app-pg__tape--a"><Marquee items={['COMING SOON']} speed={26} /></div>
        <div className="app-pg__tape app-pg__tape--b"><Marquee items={['COMING SOON']} speed={22} reverse /></div>
      </div>
    </div>
  )
}
