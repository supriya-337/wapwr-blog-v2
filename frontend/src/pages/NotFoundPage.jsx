import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="panel">
      <p className="panel__kicker">404</p>
      <h2 className="panel__title">That page is not here</h2>
      <p className="panel__text">
        The link may be old, or I may have renamed something. The latest posts are still on
        the front page.
      </p>
      <Link className="btn" to="/">
        Back to latest
      </Link>
    </div>
  )
}
