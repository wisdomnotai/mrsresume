import processSteps from "../assets/process-steps.svg";

function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="section-heading">
        <span className="section-label">THREE SIMPLE STEPS</span>

        <h2>
          From experience to finished in <span>three steps.</span>
        </h2>

        <p>
          A focused process that captures the details that matter and
          turns them into clear, recruiter-ready content.
        </p>
      </div>

      <div className="steps-container">
        <div className="step-card">
          <div className="step-number">01</div>

          <h3>Share your details</h3>

          <p>
            Answer a few guided questions about your
            background, education, skills and experience.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">02</div>

          <h3>Let AI help you</h3>

          <p>
            Get help turning your information into
            clear, professional resume content.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">03</div>

          <h3>Preview and download</h3>

          <p>
            Review your resume, make adjustments and
            download your finished PDF.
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
