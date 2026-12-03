
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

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

      <button
        className="menu-toggle"
        onClick={toggleMenu}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div className="mobile-menu">
          <a href="#features" onClick={toggleMenu}>Features</a>
          <a href="#how-it-works" onClick={toggleMenu}>How it works</a>
          <a href="#get-started" onClick={toggleMenu}>Templates</a>
          <a href="#get-started" onClick={toggleMenu}>Build my resume</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
