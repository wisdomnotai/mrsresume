function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        mrsresume
      </a>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#get-started">Templates</a>
      </div>

      <a href="#get-started" className="nav-cta">
        Build my resume
      </a>
    </nav>
  );
}

export default Navbar;
