import { Link } from 'react-router-dom'
import { useBlogs } from '../hooks/useBlogs.js'
import { EmptyState, ErrorPanel, Loading } from '../components/States.jsx'
import { FeaturedPost } from '../components/FeaturedPost.jsx'
import { PostCard } from '../components/PostCard.jsx'

export function HomePage() {
  const { data, isPending, isError, error, refetch, isFetching } = useBlogs(20)
  const blogs = data?.data ?? []
  const [featured, ...rest] = blogs

  return (
    <>
      {isPending ? <Loading /> : null}

      {isError ? (
        <ErrorPanel message={error?.message || 'Unknown error'} onRetry={refetch} />
      ) : null}

      {!isPending && !isError && blogs.length === 0 ? <EmptyState /> : null}

      {featured ? <FeaturedPost blog={featured} /> : null}

      {rest.length > 0 ? (
        <section className="latest" aria-labelledby="latest-title">
          <div className="section-head">
            <h2 id="latest-title">Latest dispatches</h2>
            <p className="section-head__meta">
              {isFetching ? 'Refreshing…' : `${blogs.length} ${blogs.length === 1 ? 'post' : 'posts'} on file`}
            </p>
          </div>

          <div className="card-grid">
            {rest.map((blog, index) => (
              <PostCard key={blog.id} blog={blog} index={index + 2} />
            ))}
          </div>

          <p className="latest__more">
            <Link className="link-arrow" to="/write">
              File your own dispatch
            </Link>
          </p>
        </section>
      ) : null}
    </>
  )
}
