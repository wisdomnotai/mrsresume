import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="logo">
            mrsresume
          </Link>

          <p>
            Turning impressive experience into irresistible first impressions,
            one thoughtfully written résumé at a time.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/#features">Features</Link>
          <Link to="/#how-it-works">How it works</Link>
          <Link to="/builder">Get started</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} mrsresume. All rights reserved.</p>
        <p>Built with care for your next opportunity.</p>
      </div>
    </footer>
  );
}

export default Footer;
