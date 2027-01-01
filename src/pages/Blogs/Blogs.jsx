import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import RevealText from '../../components/RevealText/RevealText'
import MediaFallback from '../../components/Media/MediaFallback'
import blogs from '../../data/blogs'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './Blogs.css'

export const formatBlogDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })

export default function Blogs() {
  useDocumentMeta('Journal', 'Guides, trends and behind-the-scenes stories about instant content creation from Snapshoot.')
  const [featured, ...rest] = blogs

  return (
    <div className="blogs">
      <header className="page-hero container blogs__head">
        <span className="eyebrow">Journal</span>
        <RevealText as="h1" className="h1" immediate text={['Notes from', '*behind the lens.*']} accent="muted" />
      </header>

      <div className="container">
        {featured && (
          <Link to={`/blogs/${featured.slug}`} className="blogs__featured" data-cursor="read">
            <div className="blogs__featured-media">
              <MediaFallback hue={featured.hue} />
              <span className="blogs__featured-cat mono">{featured.category}</span>
            </div>
            <div className="blogs__featured-body">
              <span className="mono">{formatBlogDate(featured.date)} · {featured.readTime}</span>
              <h2 className="blogs__featured-title">{featured.title}</h2>
              <p className="muted">{featured.excerpt}</p>
              <span className="blogs__read">Read article <ArrowUpRight size={16} strokeWidth={1.75} /></span>
            </div>
          </Link>
        )}

        <ul className="blogs__list">
          {rest.map((post, i) => (
            <li key={post.slug}>
              <Link to={`/blogs/${post.slug}`} className="blogs__row" data-cursor="read">
                <span className="mono blogs__idx">{String(i + 2).padStart(2, '0')}</span>
                <span className="blogs__row-title">{post.title}</span>
                <span className="blogs__row-excerpt muted">{post.excerpt}</span>
                <span className="mono blogs__row-meta">{post.category} · {post.readTime}</span>
                <ArrowUpRight className="blogs__row-arrow" size={22} strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
