import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import heroArtwork from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">
          Your experience, dressed for success
        </span>

        <h1>
          Make your résumé impossible to <span>ignore.</span>
        </h1>

        <p>
          You have the talent, We help the world see it. Build a polished,
          tailored résumé in minutes—with smart writing, elegant layouts,
          and not a single boring bullet point in sight.
        </p>

        <div className="hero-buttons">
          <Link to="/builder" className="hero-primary-btn">
            Create your standout résumé
            <ArrowRight size={17} aria-hidden="true" />
          </Link>

          <a href="#how-it-works" className="hero-secondary-btn">
            <Play size={18} aria-hidden="true" />
            Watch it happen
          </a>
        </div>

        <div className="hero-note">
          <span>Built for real applications</span>
          <span>ATS-friendly export</span>
        </div>
      </div>

      <div className="hero-visual">
        <img className="hero-dashboard" src={heroArtwork} alt="Example resume dashboard" />
      </div>
    </section>
  );
}

export default Hero;
