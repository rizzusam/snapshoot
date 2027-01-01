import { useState } from 'react'
import MediaFallback from './MediaFallback'
import { hasFailed, markFailed } from './mediaCache'
import './Media.css'
import { asset } from '../../utils/asset'

/** Lazy image with a fade-in and a designed fallback when the file is missing. */
export default function SmartImage({ src, alt = '', className = '', hue, tone, label, sizes, ...rest }) {
  const [failed, setFailed] = useState(() => hasFailed(src))
  const [ready, setReady] = useState(false)
  return (
    <div className={`smart-media ${ready ? 'is-ready' : ''} ${className}`} {...rest}>
      {failed ? (
        <MediaFallback hue={hue} tone={tone} label={label} />
      ) : (
        <>
          <MediaFallback hue={hue} tone={tone} className="smart-media__underlay" />
          <img
            className="smart-media__el smart-media__el--cover"
            src={asset(src)}
            alt={alt}
            loading="lazy"
            decoding="async"
            sizes={sizes}
            onLoad={() => setReady(true)}
            onError={() => { markFailed(src); setFailed(true) }}
          />
        </>
      )}
    </div>
  )
}
