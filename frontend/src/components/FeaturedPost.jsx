import { Link } from 'react-router-dom'
import { excerptOf, formatDate, readingTime } from '../lib/format.js'
import { Tag } from './Tag.jsx'

export function FeaturedPost({ blog }) {
  return (
    <section className="lead" aria-labelledby="lead-title">
      <div className="lead__body">
        <p className="kicker">Lead story</p>

        <h2 className="lead__title" id="lead-title">
          <Link to={`/posts/${blog.id}`}>{blog.title}</Link>
        </h2>

        <p className="lead__excerpt">{excerptOf(blog, 220)}</p>

        <p className="meta">
          <span>{blog.author}</span>
          <span className="meta__dot">/</span>
          <span>{formatDate(blog.createdAt)}</span>
          <span className="meta__dot">/</span>
          <span>{readingTime(blog)} min read</span>
        </p>

        <div className="lead__foot">
          <Link className="btn" to={`/posts/${blog.id}`}>
            Read the story
          </Link>
          {blog.tags?.[0] ? <Tag>{blog.tags[0]}</Tag> : null}
        </div>
      </div>

      <div className="lead__media">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt="" />
        ) : (
          <div className="lead__placeholder" aria-hidden="true">
            <span>{blog.tags?.[0] || 'Lead'}</span>
          </div>
        )}
      </div>
    </section>
  )
}
