import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Mail, MessageCircle, AtSign } from 'lucide-react'
import RevealText from '../../components/RevealText/RevealText'
import MagneticButton from '../../components/MagneticButton/MagneticButton'
import Timeline from '../../components/Timeline/Timeline'
import siteConfig, { whatsappLink } from '../../data/siteConfig'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './OurStory.css'

const pillars = [
  {
    label: 'Our Story',
    title: 'Moments move fast. Content should too.',
    text: [
      'Every celebration, launch and milestone is full of moments worth sharing — but turning them into polished content has traditionally meant long waits, scattered files and expensive production.',
      'Snapshoot was created to change that. We bring a professional creator to your moment, capture it with a storyteller\'s eye, and edit it on the spot, so you can share your reels while the moment is still happening.',
    ],
  },
  {
    label: 'Our Vision',
    title: 'Professional content, as easy as booking a ride.',
    text: ['We imagine a world where anyone — a couple, a family, a growing business — can have beautiful, professionally edited content of the moments that matter, without complexity, delay or compromise.'],
  },
  {
    label: 'Our Mission',
    title: 'Make instant, high-quality content accessible and effortless.',
    text: ['We train and support skilled creators, refine a fast phone-first workflow, and keep the experience simple from booking to posting — so every customer gets content they are proud to share.'],
  },
]

export default function OurStory() {
  useDocumentMeta('Our Story', 'Snapshoot makes instant, high-quality content creation accessible and effortless. Learn about our story, vision and mission.')
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.os__pillar', root.current).forEach((el) => {
        gsap.from(el.querySelectorAll('[data-os-in]'), {
          y: 50, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      })
      gsap.fromTo('.os__rule', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.os__pillars', start: 'top 80%', end: 'bottom 60%', scrub: true } })
    })
    return () => mm.revert()
  }, { scope: root })


  return (
    <div ref={root} className="os">
      <header className="page-hero container os__head">
        <span className="eyebrow">Our Story</span>
        <RevealText as="h1" className="os__title" immediate text={['We Capture Life', '*As It Happens.*']} />
        <p className="lead">Snapshoot is an on-demand content creation platform — professional shooting, instant editing and social-ready reels, delivered while the moment still matters.</p>
      </header>

      <section className="container os__statement" aria-label="Statement">
        <RevealText
          as="p"
          mode="scrub"
          className="os__statement-text"
          text="We believe the best moments shouldn't wait weeks to be seen. *They should be shared while they still feel alive.*"
        />
      </section>

      <section className="os__pillars container" aria-label="Story, vision and mission">
        <span className="os__rule" aria-hidden="true" />
        {pillars.map((p, i) => (
          <article className="os__pillar" key={p.label}>
            <span className="mono" data-os-in>0{i + 1} — {p.label}</span>
            <h2 className="os__pillar-title" data-os-in>{p.title}</h2>
            <div className="os__pillar-text">
              {p.text.map((t) => <p key={t.slice(0, 20)} data-os-in>{t}</p>)}
            </div>
          </article>
        ))}
      </section>

      <Timeline />

      <section className="os__creator" aria-label="Become a creator">
        <div className="container os__creator-inner">
          <span className="eyebrow">Join us</span>
          <h2 className="os__creator-title">Become a<br /><span className="text-red">Snapshoot Creator.</span></h2>
          <p className="lead">Love capturing people, energy and stories? Work flexibly, shoot meaningful moments and grow with a team that values craft.</p>
          <div className="os__creator-ctas">
            <MagneticButton to="/creators">Become a Creator</MagneticButton>
            <MagneticButton variant="ghost" href={`mailto:${siteConfig.email}?subject=${encodeURIComponent('Creator application')}`}>Email us</MagneticButton>
          </div>
        </div>
      </section>

      <section className="os__contact container" aria-label="Contact us">
        <h2 className="os__contact-title">Contact Us</h2>
        <div className="os__contact-grid">
          <a href={whatsappLink(`Hi ${siteConfig.brand}!`)} target="_blank" rel="noopener noreferrer" className="os__contact-item">
            <MessageCircle size={20} strokeWidth={1.5} /><span className="mono">WhatsApp</span><span className="os__contact-val">Chat with us <ArrowUpRight size={16} /></span>
          </a>
          <a href={`mailto:${siteConfig.email}`} className="os__contact-item">
            <Mail size={20} strokeWidth={1.5} /><span className="mono">Email</span><span className="os__contact-val">{siteConfig.email}</span>
          </a>
          <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="os__contact-item">
            <AtSign size={20} strokeWidth={1.5} /><span className="mono">Instagram</span><span className="os__contact-val">{siteConfig.instagramHandle} <ArrowUpRight size={16} /></span>
          </a>
        </div>
      </section>
    </div>
  )
}
