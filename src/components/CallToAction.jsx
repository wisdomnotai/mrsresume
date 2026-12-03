import { Link } from "react-router-dom";

function CallToAction() {
  return (
    <section className="cta-section" id="get-started">
      <div className="cta-content">
        <span className="cta-label">START YOUR APPLICATION</span>

        <h2>
          Put your experience
          in <span>its best light.</span>
        </h2>

        <p>
          Create a clear, confident resume that reflects the value you
          bring and gives recruiters a reason to take the next step.
        </p>

        <Link to="/builder" className="cta-button">
          Create my resume <span aria-hidden="true">→</span>
        </Link>

        <span className="cta-note">
          Free to start · No design experience required
        </span>
      </div>
    </section>
  );
}

export default CallToAction;
