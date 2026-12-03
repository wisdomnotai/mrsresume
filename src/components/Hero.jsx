import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">
          AI-powered resume builder
        </span>

        <h1>
          Turn your experience into your <span>next opportunity.</span>
        </h1>

        <p>
          Build a polished, tailored resume in minutes. Guided prompts,
          expert writing support, and elegant templates help you present
          your best work with confidence.
        </p>

        <div className="hero-buttons">
          <Link to="/builder" className="hero-primary-btn">
            Create your resume
            <span aria-hidden="true">&nbsp;→</span>
          </Link>

          <a href="#how-it-works" className="hero-secondary-btn">
            See how it works
          </a>
        </div>

        <div className="hero-note">
          <span>Built for real applications</span>
          <span>ATS-friendly export</span>
        </div>
      </div>

      <div className="hero-visual">
        <img className="hero-dashboard" src="/src/assets/resume-dashboard.svg" alt="Example resume dashboard" />
      </div>
    </section>
  );
}

export default Hero;
