
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="/" className="logo">
            <span className="logo-icon">m</span>
            mrsresume
          </a>

          <p>
            Helping you turn your experience into
            opportunities, one resume at a time.
          </p>
        </div>

        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#get-started">Get started</a>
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
