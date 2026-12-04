import { Link, NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="masthead">
      <div className="masthead__bar">
        <div className="container masthead__inner">
          <Link to="/" className="wordmark" aria-label="Shipping Desk, home">
            <span>Shipping</span>
            <em>Desk</em>
          </Link>

          <p className="masthead__issue">Issue 04 / Deployment</p>

          <nav className="nav" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav__link is-active' : 'nav__link')}>
              Lead
            </NavLink>
            <NavLink to="/write" className={({ isActive }) => (isActive ? 'nav__link is-active' : 'nav__link')}>
              Write a post
            </NavLink>
            <a className="nav__link" href="#about">
              About
            </a>
          </nav>
        </div>
      </div>

      <div className="container masthead__tagline">
        Field notes on <strong>containers</strong>, continuous delivery and the long way to production.
      </div>
    </header>
  )
}
