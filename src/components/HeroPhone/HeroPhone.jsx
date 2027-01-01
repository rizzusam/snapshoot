import { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react'
import SmartVideo from '../Media/SmartVideo'
import siteConfig from '../../data/siteConfig'
import './HeroPhone.css'
import { asset } from '../../utils/asset'

const badges = [
  { text: 'Edited on the spot', cls: 'hphone__badge--a' },
  { text: 'Ready in minutes', cls: 'hphone__badge--b hphone__badge--red' },
  { text: '4K vertical reels', cls: 'hphone__badge--c' },
  { text: 'Social-ready', cls: 'hphone__badge--d' },
]

/**
 * Hero phone: a 9:16 reel playing inside a realistic phone, with floating
 * service badges. An optional hand cut-out (siteConfig.heroHandImage) sits behind it.
 */
export default function HeroPhone({ onPlay, children }) {
  const [hand, setHand] = useState(true)

  return (
    <div className="hphone" data-hero-fade>
      <div className="hphone__float">
        {hand && (
          <img
            className="hphone__hand"
            src={asset(siteConfig.heroHandImage)}
            alt=""
            aria-hidden="true"
            onError={() => setHand(false)}
          />
        )}
        <button className="hphone__device" onClick={onPlay} data-cursor="play" aria-label="Play showreel">
          <span className="hphone__notch" aria-hidden="true" />
          <span className="hphone__screen">
            <SmartVideo src={siteConfig.heroVerticalVideo} hue={6} />
            <span className="hphone__ui" aria-hidden="true">
              <span className="hphone__top">
                <span className="hphone__live"><i /> REC</span>
                <span>Reels</span>
              </span>
              <span className="hphone__side">
                <Heart size={18} strokeWidth={1.75} />
                <MessageCircle size={18} strokeWidth={1.75} />
                <Send size={18} strokeWidth={1.75} />
                <Bookmark size={18} strokeWidth={1.75} />
              </span>
              <span className="hphone__caption">
                <strong>Your moment</strong>
                <span>Shot &amp; edited by Snapshoot</span>
              </span>
              <span className="hphone__progress"><i /></span>
            </span>
          </span>
        </button>

        {badges.map((b) => (
          <span key={b.text} className={`hphone__badge ${b.cls}`} aria-hidden="true">
            <i /> {b.text}
          </span>
        ))}
      </div>
      {children}
    </div>
  )
}
