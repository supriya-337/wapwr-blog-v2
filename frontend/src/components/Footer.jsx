export function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer__inner">
        <div>
          <p className="footer__mark">Shipping Desk</p>
          <p className="footer__note">
            A student blog for CSE 3395. React and Express in Docker containers, MongoDB
            Atlas behind them, deployed from a GitHub Actions pipeline.
          </p>
        </div>
        <div>
          <p className="footer__label">Built with</p>
          <p className="footer__note">MERN, TanStack Query, Docker Compose, Render</p>
        </div>
        <div>
          <p className="footer__label">Colophon</p>
          <p className="footer__note">Set in Helvetica and Georgia. Yellow ink on newsprint.</p>
        </div>
      </div>
    </footer>
  )
}
