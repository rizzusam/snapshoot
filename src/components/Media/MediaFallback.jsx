import './Media.css'

/** Elegant cinematic placeholder used whenever a video or image is missing. */
export default function MediaFallback({ label, sub = 'Coming soon', hue = 0, tone = 'red', className = '' }) {
  return (
    <div className={`media-fallback media-fallback--${tone} ${className}`} style={{ '--hue': hue }} aria-hidden={!label}>
      <div className="media-fallback__light" />
      <div className="media-fallback__light media-fallback__light--b" />
      <div className="media-fallback__frame">
        <span /><span /><span /><span />
      </div>
      {label && (
        <div className="media-fallback__meta">
          <span className="media-fallback__label">{label}</span>
          <span className="media-fallback__sub">{sub}</span>
        </div>
      )}
    </div>
  )
}
