import { WandSparkles, LayoutTemplate, Download } from "lucide-react";
import featureCards from "../assets/feature-cards.svg";

function Features() {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <span className="section-label">WHY MRSRESUME?</span>

        <h2>
          A stronger resume, <span>without the guesswork.</span>
        </h2>

        <p>
          Everything you need to shape, refine, and export a polished
          resume for your next application.
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            <WandSparkles />
          </div>
          <h3>AI-powered writing</h3>
          <p>
            Transform your experience into concise, compelling content
            tailored to the role you want.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            <LayoutTemplate />
          </div>
          <h3>Professional templates</h3>
          <p>
            Choose from carefully balanced layouts that keep your
            achievements easy to scan.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            <Download />
          </div>
          <h3>Ready-to-download PDF</h3>
          <p>
            Preview every section, make final edits, and export a clean,
            applicant-tracking-friendly PDF.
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
