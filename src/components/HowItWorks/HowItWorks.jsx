import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { CalendarDays, MapPin, Check, Scissors, Music2, Send, Download, Share2 } from 'lucide-react'
import RevealText from '../RevealText/RevealText'
import steps from '../../data/howItWorks'
import './HowItWorks.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const pad = (n) => String(n).padStart(2, '0')

function BookScreen() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1)
  return (
    <div className="scr scr--book">
      <div className="scr__head"><span className="mono">New shoot</span><span className="scr__chip">Wedding</span></div>
      <div className="scr__month">December</div>
      <div className="scr__cal">
        {days.map((d) => <span key={d} className={d === 18 ? 'is-on' : d < 6 ? 'is-off' : ''}>{d}</span>)}
      </div>
      <div className="scr__row"><CalendarDays size={14} strokeWidth={1.5} /> Sat, 18 Dec · 6:00 PM</div>
      <div className="scr__row"><MapPin size={14} strokeWidth={1.5} /> Venue, City</div>
      <div className="scr__btn">Send booking enquiry</div>
    </div>
  )
}

function ShootScreen() {
  return (
    <div className="scr scr--shoot">
      <div className="scr__scene" />
      <div className="scr__vf"><span /><span /><span /><span /></div>
      <div className="scr__rec"><i /> REC <span>00:01:24</span></div>
      <div className="scr__focus" />
      <div className="scr__shoot-foot"><span className="mono">4K · 24</span><span className="scr__shutter" /><span className="mono">1×</span></div>
    </div>
  )
}

function EditScreen() {
  return (
    <div className="scr scr--edit">
      <div className="scr__preview"><div className="scr__scene scr__scene--b" /></div>
      <div className="scr__tools"><Scissors size={14} strokeWidth={1.5} /><Music2 size={14} strokeWidth={1.5} /><span className="mono">Colour</span></div>
      <div className="scr__timeline">
        <div className="scr__track">{[22, 14, 30, 18, 16].map((w, i) => <span key={i} style={{ flex: w }} />)}</div>
        <div className="scr__track scr__track--audio"><span style={{ flex: 1 }} /></div>
        <i className="scr__playhead" />
      </div>
    </div>
  )
}

function ShareScreen() {
  return (
    <div className="scr scr--share">
      <div className="scr__reel"><div className="scr__scene scr__scene--c" /><span className="scr__ready"><Check size={12} strokeWidth={2} /> Ready</span></div>
      <div className="scr__share-row">
        <span><Send size={15} strokeWidth={1.5} /></span>
        <span><Share2 size={15} strokeWidth={1.5} /></span>
        <span><Download size={15} strokeWidth={1.5} /></span>
      </div>
      <div className="scr__btn">Post your reel</div>
    </div>
  )
}

const SCREENS = [BookScreen, ShootScreen, EditScreen, ShareScreen]

export default function HowItWorks() {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const [desktop, setDesktop] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const f = () => setDesktop(mq.matches)
    f()
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: q('.hiw__pin')[0],
        start: 'top top',
        end: () => `+=${window.innerHeight * 3}`,
        pin: true,
        scrub: true,
        refreshPriority: 1,
        onUpdate: (self) => {
          setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 0.999)))
          gsap.set(q('.hiw__line-fill'), { scaleY: self.progress })
        },
      })
      gsap.from(q('.hiw__phone'), {
        y: 120, rotate: 4, opacity: 0, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: q('.hiw__pin')[0], start: 'top 70%', once: true },
      })
    })
    mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(q('.hiw__line-fill'), { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: q('.hiw__steps')[0], start: 'top 70%', end: 'bottom 60%', scrub: true },
      })
      q('.hiw__step').forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => s.isActive && setActive(i) })
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} id="how-it-works" className="hiw" aria-label="How it works">
      <div className="hiw__pin">
        <div className="hiw__inner container">
          <div className="hiw__left">
            <span className="eyebrow">How it works</span>
            <RevealText as="h2" className="hiw__title h2" text={['From Booking', 'to *Posting.*']} />

            <ol className="hiw__steps">
              <span className="hiw__line" aria-hidden="true"><i className="hiw__line-fill" /></span>
              {steps.map((s, i) => (
                <li key={s.id} className={`hiw__step ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}>
                  <span className="hiw__num mono">Step {s.number}</span>
                  <div className="hiw__step-body">
                    <h3 className="hiw__step-title">{s.title}</h3>
                    <p className="hiw__step-text">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {desktop && (
            <div className="hiw__right" aria-hidden="true">
              <div className="hiw__counter">
                <span className="hiw__counter-big">{pad(active + 1)}</span>
                <span className="mono">/ {pad(steps.length)}</span>
              </div>
              <div className="hiw__phone">
                <div className="hiw__phone-notch" />
                <div className="hiw__screens">
                  {SCREENS.map((Screen, i) => (
                    <div key={i} className={`hiw__screen ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}>
                      <Screen />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
