import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <p className="section-label">404</p>
      <h1 id="not-found-title">Page not found</h1>
      <p>The page you requested doesn't exist or has moved.</p>
      <Link className="hero-primary-btn" to="/">Return home</Link>
    </section>
  );
}

export default NotFound;
