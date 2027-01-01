import { useState } from 'react'
import siteConfig from '../../data/siteConfig'
import './Logo.css'
import { asset } from '../../utils/asset'

/**
 * Renders the ORIGINAL Snapshoot logo PNG from /public/logos — never redrawn.
 * If the file has not been added yet, a neutral placeholder keeps the layout intact
 * (and logs a reminder) instead of showing a broken image.
 */
export default function Logo({ className = '', height = 28, variant = 'main', alt = 'Snapshoot', ...rest }) {
  const src = variant === 'select' ? siteConfig.selectLogo : siteConfig.logo
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span className={`logo logo--missing ${variant === 'select' ? 'logo--select' : ''} ${className}`} style={{ height, '--logo-h': `${height}px` }} role="img" aria-label={alt} {...rest}>
        {variant === 'select' ? (
          <span className="logo__select-text">Select</span>
        ) : (
          <span className="logo__text">Snapshoot</span>
        )}
      </span>
    )
  }

  return (
    <img
      className={`logo ${className}`}
      src={asset(src)}
      alt={alt}
      style={{ height }}
      draggable="false"
      decoding="async"
      onError={() => {
        if (import.meta.env.DEV) console.info(`[Snapshoot] Add your logo file at public${src}`)
        setFailed(true)
      }}
      {...rest}
    />
  )
}
