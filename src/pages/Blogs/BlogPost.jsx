import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import RevealText from '../../components/RevealText/RevealText'
import MediaFallback from '../../components/Media/MediaFallback'
import MagneticButton from '../../components/MagneticButton/MagneticButton'
import NotFound from '../NotFound/NotFound'
import blogs from '../../data/blogs'
import { formatBlogDate } from './Blogs'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './Blogs.css'

export default function BlogPost() {
  const { slug } = useParams()
  const index = blogs.findIndex((b) => b.slug === slug)
  const post = blogs[index]
  useDocumentMeta(post?.title || 'Article not found', post?.excerpt)
  if (!post) return <NotFound />
  const next = blogs[(index + 1) % blogs.length]

  return (
    <article className="post">
      <header className="page-hero container post__head">
        <Link to="/blogs" className="post__back mono"><ArrowLeft size={14} /> Journal</Link>
        <span className="mono">{post.category} · {formatBlogDate(post.date)} · {post.readTime}</span>
        <RevealText as="h1" className="post__title" immediate text={post.title} />
        <p className="lead">{post.excerpt}</p>
      </header>

      <div className="post__cover container"><div className="post__cover-inner"><MediaFallback hue={post.hue} /></div></div>

      <div className="container post__body-wrap">
        <div className="post__body">
          {post.body.map((block, i) => {
            if (block.type === 'h2') return <h2 key={i}>{block.text}</h2>
            if (block.type === 'quote') return <blockquote key={i}>{block.text}</blockquote>
            if (block.type === 'list') return <ul key={i}>{block.items.map((it) => <li key={it}>{it}</li>)}</ul>
            return <p key={i}>{block.text}</p>
          })}
          <div className="post__cta">
            <p>Ready to create your own reels?</p>
            <MagneticButton to="/booking">Book a Shoot</MagneticButton>
          </div>
        </div>
      </div>

      {next && next.slug !== post.slug && (
        <Link to={`/blogs/${next.slug}`} className="post__next container" data-cursor="read">
          <span className="mono">Next article</span>
          <span className="post__next-title">{next.title} <ArrowUpRight size={28} strokeWidth={1.5} /></span>
        </Link>
      )}
    </article>
  )
}
