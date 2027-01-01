import { useRef, Fragment } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './RevealText.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Parses "*word*" into accent spans. */
function segments(line) {
  return line.split(/(\*[^*]+\*)/g).filter(Boolean).map((s) =>
    s.startsWith('*') ? { text: s.slice(1, -1), accent: true } : { text: s, accent: false },
  )
}

/**
 * Masked text reveal.
 * mode: 'lines' (line-by-line), 'words' (word-by-word), 'scrub' (words light up with scroll)
 * Wrap words with *asterisks* to highlight them in the accent colour.
 * immediate + when: play on mount once `when` is true (used after the intro).
 */
export default function RevealText({
  as: Tag = 'h2', text, className = '', mode = 'lines', accent = 'red',
  delay = 0, start = 'top 85%', immediate = false, when = true, stagger, duration = immediate ? 0.36 : 1.25,
}) {
  const ref = useRef(null)
  const lines = Array.isArray(text) ? text : [text]

  useGSAP(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = el.querySelectorAll('[data-reveal]')

    if (mode === 'scrub') {
      gsap.fromTo(targets, { opacity: 0.14 }, {
        opacity: 1, ease: 'none', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: 0.6 },
      })
      return
    }

    // Explicit y: 0 guards against StrictMode's double effect run leaving a px offset behind
    const hidden = { y: 0, yPercent: 115 }
    if (immediate && !when) { gsap.set(targets, hidden); return }
    gsap.fromTo(targets, hidden, {
      y: 0, yPercent: 0, duration, delay, ease: 'expo.out',
      stagger: stagger ?? (immediate ? 0.028 : mode === 'lines' ? 0.12 : 0.045),
      scrollTrigger: immediate ? undefined : { trigger: el, start, once: true },
    })
  }, { scope: ref, dependencies: [when] })

  return (
    <Tag ref={ref} className={`reveal reveal--${mode} reveal--accent-${accent} ${className}`}>
      <span className="sr-only">{lines.join(' ').replace(/\*/g, '')}</span>
      <span aria-hidden="true">
        {lines.map((line, li) => (
          <span className="reveal__line" key={li}>
            {mode === 'lines' ? (
              <span className="reveal__mask">
                <span data-reveal className="reveal__inner">
                  {segments(line).map((s, i) => (
                    <span key={i} className={s.accent ? 'reveal__accent' : undefined}>{s.text}</span>
                  ))}
                </span>
              </span>
            ) : (
              segments(line).map((s, si) => (
                <Fragment key={si}>
                  {s.text.split(/(\s+)/).filter((w) => w.length).map((w, wi) =>
                    /^\s+$/.test(w) ? (
                      <Fragment key={wi}> </Fragment>
                    ) : (
                      <span className="reveal__mask reveal__mask--word" key={wi}>
                        <span data-reveal className={`reveal__inner ${s.accent ? 'reveal__accent' : ''}`}>{w}</span>
                      </span>
                    ),
                  )}
                </Fragment>
              ))
            )}
          </span>
        ))}
      </span>
    </Tag>
  )
}
