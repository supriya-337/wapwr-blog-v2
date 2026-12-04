import { Link } from 'react-router-dom'
import { excerptOf, formatDate, readingTime } from '../lib/format.js'
import { Tag } from './Tag.jsx'

export function PostCard({ blog, index }) {
  return (
    <article className="card">
      <div className="card__head">
        <span className="card__index">{String(index).padStart(2, '0')}</span>
        <Tag>{blog.tags?.[0]}</Tag>
      </div>

      <h3 className="card__title">
        <Link to={`/posts/${blog.id}`}>{blog.title}</Link>
      </h3>

      <p className="card__excerpt">{excerptOf(blog)}</p>

      <p className="meta">
        <span>{blog.author}</span>
        <span className="meta__dot">/</span>
        <span>{formatDate(blog.createdAt)}</span>
        <span className="meta__dot">/</span>
        <span>{readingTime(blog)} min</span>
      </p>
    </article>
  )
}
