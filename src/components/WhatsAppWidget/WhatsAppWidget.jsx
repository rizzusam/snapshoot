import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, ArrowUpRight } from 'lucide-react'
import siteConfig, { whatsappLink } from '../../data/siteConfig'
import './WhatsAppWidget.css'

const quick = [
  { label: 'I want to book a shoot', msg: `Hi ${siteConfig.brand}! I'd like to book a shoot.` },
  { label: 'Ask about pricing', msg: `Hi ${siteConfig.brand}! Could you share pricing details?` },
  { label: 'Snapshoot Select enquiry', msg: `Hi ${siteConfig.brand}! I'm interested in Snapshoot Select.` },
  { label: 'Something else', msg: `Hi ${siteConfig.brand}!` },
]

/** Floating WhatsApp chat button with quick-start messages. */
export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [open])

  return (
    <div ref={ref} className="wa">
      <AnimatePresence>
        {open && (
          <motion.div
            className="wa__panel"
            role="dialog"
            aria-label="Chat with Snapshoot on WhatsApp"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="wa__head">
              <span className="wa__status" aria-hidden="true" />
              <div>
                <strong>{siteConfig.brand}</strong>
                <span className="mono">Usually replies on WhatsApp</span>
              </div>
            </div>
            <p className="wa__bubble">Hi there! How can we help you capture your moment?</p>
            <ul className="wa__quick">
              {quick.map((q) => (
                <li key={q.label}>
                  <a href={whatsappLink(q.msg)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                    {q.label} <ArrowUpRight size={14} strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <button className={`wa__btn ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close WhatsApp chat' : 'Chat on WhatsApp'}>
        <span className="wa__icon wa__icon--chat"><MessageCircle size={22} strokeWidth={1.75} /></span>
        <span className="wa__icon wa__icon--close"><X size={20} strokeWidth={1.75} /></span>
      </button>
    </div>
  )
}
