import { WandSparkles, LayoutTemplate, Download } from "lucide-react";
import featureCards from "../assets/feature-cards.svg";

function Features() {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <span className="section-label">WHY MRSRESUME?</span>

        <h2>
          Your best work, <span>wearing its finest suit.</span>
        </h2>

        <p>
          Less second-guessing. Less recycled résumé language. Just a clear,
          confident story that makes recruiters want to keep reading.
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            <WandSparkles />
          </div>
          <h3>AI with excellent taste</h3>
          <p>
            Turns your experience into sharp, meaningful writing—tailored to
            the role, with none of the robotic résumé clichés.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            <LayoutTemplate />
          </div>
          <h3>Layouts that know the assignment</h3>
          <p>
            Clean hierarchy, effortless scanning, and just enough style to
            feel memorable—never loud enough to feel desperate.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            <Download />
          </div>
          <h3>One click from ready to sent</h3>
          <p>
            Review every detail, perfect the finish, and export a crisp PDF
            made for real applications and serious opportunity.
          </p>
        </div>
      </div>

      <div className="feature-showcase">
        <img src={featureCards} alt="Resume writing, templates, and PDF export" />
      </div>
    </section>
  );
}

export default Features;
