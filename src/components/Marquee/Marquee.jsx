import './Marquee.css'

/** Seamless, GPU-friendly typographic marquee. */
export default function Marquee({ items, speed = 38, reverse = false, className = '', separator = '✦' }) {
  const row = (hidden) => (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span className="marquee__item" key={i}>
          {t}
          <span className="marquee__sep" aria-hidden="true">{separator}</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''} ${className}`} style={{ '--speed': `${speed}s` }}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
