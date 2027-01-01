import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X, Maximize } from 'lucide-react'
import MediaFallback from '../Media/MediaFallback'
import { hasFailed, markFailed } from '../Media/mediaCache'
import { useLenis } from '../SmoothScroll/SmoothScroll'
import './VideoLightbox.css'
import { asset } from '../../utils/asset'

const fmt = (s) => {
  if (!Number.isFinite(s)) return '00:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

function Player({ item, onClose, onChange }) {
  const list = item.playlist || []
  const move = delta => {
    const index = list.findIndex(v => v.id === item.id)
    onChange({ ...list[(index + delta + list.length) % list.length], playlist: list })
  }
  const videoRef = useRef(null)
  const closeRef = useRef(null)
  const stageRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [failed, setFailed] = useState(() => hasFailed(item.src))
  const [idle, setIdle] = useState(false)
  const idleTimer = useRef(null)

  const toggle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }, [])

  const toggleMute = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }, [])

  const wake = () => {
    setIdle(false)
    clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => setIdle(true), 2600)
  }

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const v = videoRef.current
    v?.play().catch(() => {})
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle() }
      else if (e.key === 'm') toggleMute()
      else if (e.key === 'ArrowRight' && videoRef.current) videoRef.current.currentTime += 5
      else if (e.key === 'ArrowLeft' && videoRef.current) videoRef.current.currentTime -= 5
    }
    window.addEventListener('keydown', onKey)
    return () => { v?.pause(); window.removeEventListener('keydown', onKey); clearTimeout(idleTimer.current) }
  }, [onClose, toggle, toggleMute])

  const seek = (e) => {
    const v = videoRef.current
    if (!v || !duration) return
    const r = e.currentTarget.getBoundingClientRect()
    v.currentTime = ((e.clientX - r.left) / r.width) * duration
  }

  const fullscreen = () => {
    const el = stageRef.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen()
    else if (el.requestFullscreen) el.requestFullscreen()
    else if (videoRef.current?.webkitEnterFullscreen) videoRef.current.webkitEnterFullscreen()
  }

  const portrait = item.orientation === 'portrait'

  return (
    <motion.div
      className={`lightbox ${idle && playing ? 'is-idle' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={item.title ? `Video: ${item.title}` : 'Video player'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={wake} onPointerDown={wake} onFocus={wake}
      data-lenis-prevent
    >
      <div className="lightbox__backdrop" onClick={onClose} />

      <header className="lightbox__top">
        <div className="lightbox__info">
          <span className="lightbox__rec" aria-hidden="true" />
          <span className="mono">{item.category || 'Snapshoot'}</span>
          {item.title && <span className="lightbox__title">{item.title}</span>}
        </div>
        {list.length > 1 && <div className="lightbox__nav">
          <button className="lightbox__close" aria-label="Previous reel" onClick={() => move(-1)}><ChevronLeft /></button>
          <button className="lightbox__close" aria-label="Next reel" onClick={() => move(1)}><ChevronRight /></button>
        </div>}
        <button ref={closeRef} className="lightbox__close" onClick={onClose} aria-label="Close video" data-cursor="close">
          <X size={20} strokeWidth={1.5} />
        </button>
      </header>

      <motion.div
        ref={stageRef}
        className={`lightbox__stage ${portrait ? 'lightbox__stage--portrait' : ''}`}
        initial={{ scale: 0.92, clipPath: 'inset(12% 12% 12% 12%)' }}
        animate={{ scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ scale: 0.95, clipPath: 'inset(8% 8% 8% 8%)' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {failed ? (
          <MediaFallback label={item.title || 'Showreel'} sub="This film will appear here soon" hue={item.hue} />
        ) : (
          <video
            ref={videoRef}
            className="lightbox__video"
            src={asset(item.src)}
            poster={item.poster || undefined}
            autoPlay
            playsInline
            onClick={toggle}
            onPlay={() => { setPlaying(true); wake() }}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onError={() => { markFailed(item.src); setFailed(true) }}
          />
        )}
      </motion.div>

      {!failed && (
        <div className="lightbox__controls">
          <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="lightbox__btn">
            {playing ? <Pause size={18} strokeWidth={1.5} /> : <Play size={18} strokeWidth={1.5} />}
          </button>
          <span className="lightbox__time mono">{fmt(time)}</span>
          <div
            className="lightbox__bar"
            onClick={seek}
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration) || 0}
            aria-valuenow={Math.round(time)}
            onKeyDown={(e) => {
              if (!videoRef.current) return
              if (e.key === 'ArrowRight') videoRef.current.currentTime += 5
              if (e.key === 'ArrowLeft') videoRef.current.currentTime -= 5
            }}
          >
            <span className="lightbox__bar-fill" style={{ transform: `scaleX(${duration ? time / duration : 0})` }} />
          </div>
          <span className="lightbox__time mono">{fmt(duration)}</span>
          <button onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} className="lightbox__btn">
            {muted ? <VolumeX size={18} strokeWidth={1.5} /> : <Volume2 size={18} strokeWidth={1.5} />}
          </button>
          <button onClick={fullscreen} aria-label="Fullscreen" className="lightbox__btn lightbox__btn--fs">
            <Maximize size={17} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </motion.div>
  )
}

export default function VideoLightbox({ item, onClose, onChange }) {
  const lenis = useLenis()
  useEffect(() => {
    if (!item) return
    lenis?.stop()
    document.body.classList.add('is-locked')
    return () => {
      lenis?.start()
      document.body.classList.remove('is-locked')
    }
  }, [item, lenis])

  return createPortal(
    <AnimatePresence>{item && <Player onChange={onChange} key={item.src} item={item} onClose={onClose} />}</AnimatePresence>,
    document.body,
  )
}
