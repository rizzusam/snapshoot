import { useEffect } from 'react'

const BASE = 'Snapshoot'

/** Updates the document title and description for each route (SEO + sharing). */
export default function useDocumentMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — ${BASE}` : `${BASE} — Shot in Moments. Ready in Minutes.`
    if (description) {
      const set = (sel, attr) => {
        const el = document.querySelector(sel)
        if (el) el.setAttribute(attr, description)
      }
      set('meta[name="description"]', 'content')
      set('meta[property="og:description"]', 'content')
      set('meta[name="twitter:description"]', 'content')
    }
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', document.title)
  }, [title, description])
}
