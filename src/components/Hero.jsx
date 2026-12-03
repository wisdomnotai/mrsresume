
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">
          ✦ YOUR CAREER JOURNEY STARTS HERE
        </span>

        <h1>
          Your next opportunity starts with a{" "}
          <span>better resume.</span>
        </h1>

        <p>
          Create a professional resume that tells your story.
          Answer a few simple questions and let AI help you
          put your best foot forward.
        </p>

        <div className="hero-buttons">
          <a href="#get-started" className="hero-primary-btn">
            Build my resume →
          </a>

          <a href="#how-it-works" className="hero-secondary-btn">
            See how it works
          </a>
        </div>

        <div className="hero-note">
          ✓ Simple process
          <span>✓ Professional templates</span>
          <span>✓ PDF download</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="preview-card">
          <div className="preview-header">
            <span>RESUME PREVIEW</span>
            <span className="preview-status">● READY</span>
          </div>

          <div className="resume-paper">
            <div className="resume-avatar">JD</div>

            <h2>Jane Doe</h2>
            <p className="resume-role">Product Designer</p>

            <div className="resume-line"></div>

            <h3>ABOUT ME</h3>
            <p className="resume-description">
              Creative professional passionate about
              building meaningful digital experiences.
            </p>

            <h3>EXPERIENCE</h3>
            <div className="resume-experience">
              <strong>Senior Product Designer</strong>
              <span>Creative Studio · 2022 — Present</span>
            </div>

            <div className="resume-experience">
              <strong>UI/UX Designer</strong>
              <span>Digital Works · 2020 — 2022</span>
            </div>

            <h3>EDUCATION</h3>
            <div className="resume-experience">
              <strong>B.Sc. Design</strong>
              <span>University of Example</span>
            </div>
          </div>
        </div>

        <div className="floating-badge">
          ✦ Your story, professionally told.
        </div>
      </div>
    </section>
  );
}

export default Hero;
