import { Link } from 'react-router-dom'

export function Loading({ label = 'Loading the latest posts' }) {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__rule" />
      <p>{label}…</p>
      <div className="loading__lines" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

export function ErrorPanel({ message, onRetry }) {
  return (
    <div className="panel panel--error" role="alert">
      <p className="panel__kicker">Something broke</p>
      <h2 className="panel__title">The posts did not load</h2>
      <p className="panel__text">{message}</p>
      {onRetry ? (
        <button type="button" className="btn btn--ghost" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  )
}

export function EmptyState() {
  return (
    <div className="panel">
      <p className="panel__kicker">Empty page</p>
      <h2 className="panel__title">No posts yet</h2>
      <p className="panel__text">
        The database is empty. Write the first post and it will show up here.
      </p>
      <Link className="btn" to="/write">
        Write the first post
      </Link>
    </div>
  )
}
