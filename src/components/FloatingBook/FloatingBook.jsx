import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './FloatingBook.css'

/** Mobile-only floating "Book a Shoot" button, shown after the hero. */
export default function FloatingBook() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)

  useEffect(() => {
    // On the home page, wait until the pinned hero sequence has finished
    const threshold = () => window.innerHeight * (pathname === '/' ? 2.4 : 0.7)
    const onScroll = () => setShow(window.scrollY > threshold())
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  if (pathname.startsWith('/booking')) return null

  return (
    <Link to="/booking" className={`floating-book ${show ? 'is-visible' : ''}`} aria-hidden={!show} tabIndex={show ? 0 : -1}>
      <span className="floating-book__dot" aria-hidden="true" />
      Book a Shoot
      <ArrowUpRight size={16} strokeWidth={1.75} />
    </Link>
  )
}
