import processSteps from "../assets/process-steps.svg";

function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="section-heading">
        <span className="section-label">THREE BEAUTIFULLY SIMPLE STEPS</span>

        <h2>
          From “where do I start?” to <span>ready to apply.</span>
        </h2>

        <p>
          No blank-page panic. No résumé-writing degree required. Just a
          guided process that handles the awkward part—making you sound brilliant.
        </p>
      </div>

      <div className="steps-container">
        <div className="step-card">
          <div className="step-number">01</div>

          <h3>Bring the receipts</h3>

          <p>
            Add your experience, education, skills, and proudest projects.
            Humble is charming; your résumé should still show the good stuff.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">02</div>

          <h3>Let AI find the sparkle</h3>

          <p>
            Transform plain responsibilities into focused, relevant language
            that makes your value unmistakably easy to understand.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">03</div>

          <h3>Inspect, polish, conquer</h3>

          <p>
            Preview every section, make it unmistakably yours, then download
            the polished PDF and send it somewhere ambitious.
          </p>
        </div>
      </div>

      <div className="process-showcase">
        <img src={processSteps} alt="Resume creation process from details to PDF" />
      </div>
    </section>
  );
}

export default HowItWorks;
