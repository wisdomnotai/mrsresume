import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function CallToAction() {
  return (
    <section className="cta-section" id="get-started">
      <div className="cta-content">
        <span className="cta-label">YOUR NEXT CHAPTER STARTS HERE</span>

        <h2>
          Give your ambition
          <span> somewhere beautiful to land.</span>
        </h2>

        <p>
          Create a confident, career-ready résumé that earns a closer look—
          in less time than it takes to overthink a subject line.
        </p>

        <Link to="/builder" className="cta-button">
          Make my résumé shine <ArrowRight size={18} aria-hidden="true" />
        </Link>

        <span className="cta-note">
          Free to start · Beautifully guided · No design degree required
        </span>
      </div>
    </section>
  );
}

export default CallToAction;
