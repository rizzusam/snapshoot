import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import MediaFallback from './MediaFallback'
import { hasFailed, markFailed } from './mediaCache'
import './Media.css'
import { asset } from '../../utils/asset'

/**
 * Lazy, viewport-aware video.
 * - Loads only when near the viewport.
 * - Autoplays muted while visible, pauses when off-screen.
 * - Falls back to a designed placeholder if the file is missing — never a broken player.
 * `active` (optional) overrides visibility-based playback (e.g. hover-to-play).
 */
const SmartVideo = forwardRef(function SmartVideo(
  { src, poster, className = '', fit = 'cover', autoPlay = true, active, loop = true, label, sub, hue, tone, onReady, onFail, ...rest },
  ref,
) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [failed, setFailed] = useState(() => hasFailed(src))
  const [ready, setReady] = useState(false)

  useImperativeHandle(ref, () => videoRef.current, [])

  useEffect(() => {
    setFailed(hasFailed(src))
    setReady(false)
  }, [src])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const nearIO = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '400px 0px' })
    const visIO = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && e.intersectionRatio > 0.2), { threshold: [0, 0.2, 0.5] })
    nearIO.observe(el)
    visIO.observe(el)
    return () => { nearIO.disconnect(); visIO.disconnect() }
  }, [])

  const shouldPlay = active !== undefined ? active && visible : autoPlay && visible

  useEffect(() => {
    const v = videoRef.current
    if (!v || failed || !near) return
    if (shouldPlay) {
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    } else {
      v.pause()
    }
  }, [shouldPlay, near, failed, ready])

  const fail = () => {
    markFailed(src)
    setFailed(true)
    onFail && onFail()
  }

  return (
    <div ref={wrapRef} className={`smart-media ${ready ? 'is-ready' : ''} ${className}`} {...rest}>
      {failed ? (
        <MediaFallback label={label} sub={sub} hue={hue} tone={tone} />
      ) : (
        <>
          <MediaFallback hue={hue} tone={tone} className="smart-media__underlay" />
          {near && (
            <video
              ref={videoRef}
              className={`smart-media__el smart-media__el--${fit}`}
              src={asset(src)}
              poster={poster || undefined}
              muted
              playsInline
              loop={loop}
              preload="metadata"
              onLoadedData={() => { setReady(true); onReady && onReady(videoRef.current) }}
              onError={fail}
              aria-hidden="true"
              tabIndex={-1}
            />
          )}
        </>
      )}
    </div>
  )
})

export default SmartVideo
