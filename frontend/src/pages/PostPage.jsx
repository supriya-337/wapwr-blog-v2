import { Link, useParams } from 'react-router-dom'
import { useBlog } from '../hooks/useBlogs.js'
import { formatDate, readingTime } from '../lib/format.js'
import { TagList } from '../components/Tag.jsx'
import { Loading } from '../components/States.jsx'

export function PostPage() {
  const { id } = useParams()
  const { data, isPending, isError, error } = useBlog(id)
  const blog = data?.data

  if (isPending) return <Loading label="Opening the post" />

  if (isError) {
    const notFound = error?.status === 404
    return (
      <div className="panel panel--error">
        <p className="panel__kicker">{notFound ? '404' : 'Error'}</p>
        <h2 className="panel__title">
          {notFound ? 'This post does not exist' : 'The post did not load'}
        </h2>
        <p className="panel__text">{error?.message}</p>
        <Link className="btn" to="/">
          Back to latest
        </Link>
      </div>
    )
  }

  const paragraphs = String(blog.content)
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  return (
    <article className="post">
      <Link className="post__back" to="/">
        Back to latest
      </Link>

      {blog.tags?.[0] ? <p className="kicker">{blog.tags[0]}</p> : null}
      <h1 className="post__title">{blog.title}</h1>

      <p className="meta post__meta">
        <span>By {blog.author}</span>
        <span className="meta__dot">·</span>
        <span>{formatDate(blog.createdAt)}</span>
        <span className="meta__dot">·</span>
        <span>{readingTime(blog)} min read</span>
      </p>

      {blog.coverImage ? (
        <figure className="post__figure">
          <img src={blog.coverImage} alt="" />
        </figure>
      ) : null}

      <div className="prose">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <TagList tags={blog.tags} />

      <div className="post__foot">
        <Link className="link-arrow" to="/">
          More from the archive
        </Link>
        <Link className="link-arrow" to="/write">
          Write your own
        </Link>
      </div>
    </article>
  )
}
