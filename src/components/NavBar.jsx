import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to="/" className="logo" onClick={closeMenu}>
        mrsresume
      </Link>

      <div className="nav-links">
        {isLanding ? (
          <>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <Link to="/builder">Templates</Link>
          </>
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/#features">Features</Link>
            <Link to="/#how-it-works">How it works</Link>
          </>
        )}
      </div>

      <Link to="/builder" className="nav-cta">
        Get started
      </Link>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={28} strokeWidth={2.6} /> : <Menu size={28} strokeWidth={2.6} />}
      </button>

      {menuOpen && (
        <div className="mobile-menu">
          {isLanding ? (
            <>
              <a href="#features" onClick={closeMenu}>
                Features
              </a>
              <a href="#how-it-works" onClick={closeMenu}>
                How it works
              </a>
              <Link to="/builder" onClick={closeMenu}>
                Templates
              </Link>
            </>
          ) : (
            <>
              <Link to="/" onClick={closeMenu}>
                Home
              </Link>
              <Link to="/#features" onClick={closeMenu}>
                Features
              </Link>
              <Link to="/#how-it-works" onClick={closeMenu}>
                How it works
              </Link>
            </>
          )}
          <Link
            to="/builder"
            className="mobile-menu-cta"
            onClick={closeMenu}
          >
            Get started
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
