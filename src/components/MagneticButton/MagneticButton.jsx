import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowDown, Play } from 'lucide-react'
import useMagnetic from '../../hooks/useMagnetic'
import './MagneticButton.css'

/**
 * Premium CTA: magnetic pull, rolling label and a sliding arrow.
 * Pass `to` for internal routes, `href` for external links, or `onClick` for actions.
 */
export default function MagneticButton({
  children, to, href, onClick, variant = 'primary', icon = 'arrow', size = 'md',
  className = '', strength = 0.3, type = 'button', disabled, ...rest
}) {
  const ref = useMagnetic(strength)
  const cls = `mbtn mbtn--${variant} mbtn--${size} ${disabled ? 'is-disabled' : ''} ${className}`
  const label = typeof children === 'string' ? children : undefined

  const inner = (
    <>
      <span className="mbtn__roll" data-text={label}>
        <span>{children}</span>
      </span>
      {icon === 'arrow' && (
        <span className="mbtn__icon" aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={1.75} className="mbtn__arrow mbtn__arrow--a" />
          <ArrowUpRight size={16} strokeWidth={1.75} className="mbtn__arrow mbtn__arrow--b" />
        </span>
      )}
      {icon === 'down' && (
        <span className="mbtn__icon mbtn__icon--down" aria-hidden="true">
          <ArrowDown size={16} strokeWidth={1.75} />
        </span>
      )}
      {icon === 'play' && (
        <span className="mbtn__icon mbtn__icon--play" aria-hidden="true">
          <Play size={12} strokeWidth={0} fill="currentColor" />
        </span>
      )}
    </>
  )

  return (
    <span ref={ref} className="mbtn-wrap">
      {to ? (
        <Link to={to} className={cls} onClick={onClick} {...rest}>{inner}</Link>
      ) : href ? (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer" onClick={onClick} {...rest}>{inner}</a>
      ) : (
        <button type={type} className={cls} onClick={onClick} disabled={disabled} {...rest}>{inner}</button>
      )}
    </span>
  )
}
