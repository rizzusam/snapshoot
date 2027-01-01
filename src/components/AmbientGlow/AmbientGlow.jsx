import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './AmbientGlow.css'

/**
 * Warm red ambient light that sits over the whole site (screen blend),
 * drifting slowly. It fades out on the gold Snapshoot Select experience.
 */
export default function AmbientGlow() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (pathname.startsWith('/select')) { setHidden(true); return }
    setHidden(false)
    const el = document.getElementById('select')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting && e.intersectionRatio > 0.25), { threshold: [0, 0.25, 0.5] })
    const t = setTimeout(() => {
      const target = document.getElementById('select')
      if (target) io.observe(target)
    }, 400)
    return () => { clearTimeout(t); io.disconnect() }
  }, [pathname])

  return (
    <div className={`ambient ${hidden ? 'is-hidden' : ''}`} aria-hidden="true">
      <span className="ambient__a" />
      <span className="ambient__b" />
    </div>
  )
}
