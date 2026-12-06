import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Download, Pencil, Undo2, WandSparkles } from "lucide-react";

import PersonalInfoForm from "../components/PersonalInfoForm";
import EducationForm from "../components/EducationForm";
import ExperienceForm from "../components/ExperienceForm";
import SkillsForm from "../components/SkillsForm";
import ProjectsForm from "../components/ProjectsForm";
import ResumePreview from "../components/ResumePreview";

import "../styles/Builder.css";
import "../styles/polished.css";

function Builder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("mrsresume-draft"));
      if (saved?.personalInfo && Array.isArray(saved.education) && Array.isArray(saved.experience) && Array.isArray(saved.skills) && Array.isArray(saved.projects)) {
        return {
          ...saved,
          personalInfo: {
            linkedin: "",
            x: "",
            instagram: "",
            github: "",
            ...saved.personalInfo,
          },
        };
      }
    } catch {
      // Ignore invalid saved drafts.
    }
    return {
      personalInfo: {
        firstName: "",
        lastName: "",
        jobTitle: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        x: "",
        instagram: "",
        github: "",
      },
      education: [],
      experience: [],
      skills: [],
      projects: [],
    };
  });

  const [targetJobTitle, setTargetJobTitle] = useState("");
  const [targetJobDescription, setTargetJobDescription] = useState("");
  const [optimizedData, setOptimizedData] = useState(null);
  const [optimizationSuggestions, setOptimizationSuggestions] = useState([]);
  const [optimizationKeywords, setOptimizationKeywords] = useState([]);
  const [showOptimized, setShowOptimized] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationStatus, setOptimizationStatus] = useState("");
  const [optimizationError, setOptimizationError] = useState("");
  const [navigationError, setNavigationError] = useState("");

  const steps = [
    { title: "Personal Information", component: PersonalInfoForm },
    { title: "Education", component: EducationForm },
    { title: "Work Experience", component: ExperienceForm },
    { title: "Skills", component: SkillsForm },
    { title: "Projects", component: ProjectsForm },
  ];

  const CurrentStepComponent = steps[currentStep].component;

  const handleNext = () => {
    setNavigationError("");

    if (currentStep === 0) {
      const { firstName, lastName, jobTitle, email } = resumeData.personalInfo;
      if (!firstName.trim() || !lastName.trim() || !jobTitle.trim()) {
        setNavigationError("Complete your name and professional title before continuing.");
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setNavigationError("Enter a valid email address before continuing.");
        return;
      }
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep((previousStep) => previousStep + 1);
    }
  };

  const handleBack = () => {
    setNavigationError("");
    if (currentStep > 0) {
      setCurrentStep((previousStep) => previousStep - 1);
    }
  };

  const handleSubmit = () => {
    const { firstName, lastName, jobTitle } = resumeData.personalInfo;

    if (!firstName.trim() || !lastName.trim() || !jobTitle.trim()) {
      setNavigationError("Complete Personal Information before generating your resume.");
      setCurrentStep(0);
      return;
    }

    setNavigationError("");
    setShowPreview(true);
  };

  const handleEdit = () => {
    setShowPreview(false);
    setCurrentStep(0);
  };

  const handleOptimize = async () => {
    if (isOptimizing) return;

    setIsOptimizing(true);
    setOptimizationError("");
    setOptimizationStatus("Optimizing your resume with AI...");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 60000);

    try {
      const response = await fetch("/api/optimize-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          resumeData,
          targetJobTitle,
          targetJobDescription,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(payload?.error || "Resume optimization failed. Please try again.");
      }

      if (!payload?.resumeData) {
        throw new Error("The AI returned an incomplete resume. Please try again.");
      }

      setOptimizedData(payload.resumeData);
      setOptimizationSuggestions(payload.suggestions || []);
      setOptimizationKeywords(payload.keywords || []);
      setShowOptimized(true);
      setOptimizationStatus("AI optimization is ready. Review it before applying.");
    } catch (error) {
      if (error?.name === "AbortError") {
        setOptimizationError("The AI request timed out. Please try again.");
      } else {
        setOptimizationError(error.message || "Resume optimization failed. Please try again.");
      }
      setOptimizationStatus("");
    } finally {
      setIsOptimizing(false);
      window.clearTimeout(timeout);
    }
  };

  const handleApplyOptimization = () => {
    if (!optimizedData) return;
    setResumeData(optimizedData);
    setShowOptimized(false);
    setOptimizationStatus("Optimized changes have been applied to your resume.");
  };

  const handleKeepOriginal = () => {
    setShowOptimized(false);
    setOptimizationStatus("Original resume kept. Your data was not changed.");
  };

  const handleDownload = async () => {
    if (isDownloading) return;

    const resume = document.getElementById("resume-to-download");
    if (!resume) {
      setOptimizationError("Resume preview not found.");
      return;
    }

    const name = [resumeData.personalInfo.firstName, resumeData.personalInfo.lastName]
      .filter(Boolean)
      .join("-")
      .replace(/[^a-z0-9-_]+/gi, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase();

    setIsDownloading(true);
    setOptimizationError("");
    setOptimizationStatus("Preparing your PDF...");

    try {
      const module = await import("html2pdf.js");
      const html2pdf = module.default;

      await html2pdf()
        .set({
          margin: [10, 10, 10, 10],
          filename: `${name || "resume"}-resume.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, letterRendering: true },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["css", "legacy"] },
        })
        .from(resume)
        .save();

      setOptimizationStatus("Your resume PDF has been downloaded.");
    } catch (error) {
      setOptimizationError(error instanceof Error ? "Could not download the PDF. Please try again." : "Could not download the PDF.");
      setOptimizationStatus("");
    } finally {
      setIsDownloading(false);
    }
  };

  useEffect(() => {
    localStorage.setItem("mrsresume-draft", JSON.stringify(resumeData));
  }, [resumeData]);

  const previewData = showOptimized && optimizedData ? optimizedData : resumeData;

  return (
    <div className="builder-container">
      <div className="builder-main" id="top">
        {!showPreview ? (
          <>
            <div className="builder-header">
              <h1>Build a résumé worth opening</h1>
              <p>{steps[currentStep].title}</p>
            </div>

            <div className="builder-progress-wrap" aria-label={`Step ${currentStep + 1} of ${steps.length}`}>
              {steps.map((step, index) => (
                <div className={`progress-step ${index === currentStep ? "active" : ""} ${index < currentStep ? "complete" : ""}`} key={step.title}>
                  <div className="progress-step-line" />
                  <span className="progress-step-label">{step.title}</span>
                </div>
              ))}
            </div>

            <div className="builder-form">
              <CurrentStepComponent resumeData={resumeData} setResumeData={setResumeData} />
            </div>

            <div className="step-navigation">
              <button type="button" onClick={handleBack} disabled={currentStep === 0}>
                <ArrowLeft size={17} /> Back
              </button>
              {currentStep < steps.length - 1 ? (
                <button type="button" onClick={handleNext}>
                  Save and continue <ArrowRight size={17} />
                </button>
              ) : (
                <button type="button" onClick={handleSubmit}>
                  <Check size={17} /> Generate resume
                </button>
              )}
            </div>

            {navigationError && <div className="navigation-error">{navigationError}</div>}
          </>
        ) : (
          <div className="preview-container">
            <div className="preview-title">
              <h1>Give it one magnificent final look</h1>
            </div>

            <div className="preview-actions">
              <button type="button" onClick={handleEdit}>
                <Pencil size={17} /> Edit resume
              </button>
              <button type="button" onClick={handleDownload} disabled={isDownloading}>
                <Download size={17} /> {isDownloading ? "Preparing PDF..." : "Download PDF"}
              </button>
            </div>

            <div className="preview-layout">
              <aside className="ai-tools" aria-label="AI resume optimization">
                <div className="ai-tools-heading">
                  <div>
                    <span className="ai-badge">AI</span>
                    <h2>ATS Resume Optimizer</h2>
                  </div>
                  <button type="button" onClick={handleOptimize} disabled={isOptimizing}>
                    <WandSparkles size={17} /> {isOptimizing ? "Optimizing..." : "Optimize with AI"}
                  </button>
                </div>

                <div className="ai-target-fields">
                  <div className="form-group">
                    <label htmlFor="targetJobTitle">Target job title <span>(optional)</span></label>
                    <input id="targetJobTitle" value={targetJobTitle} onChange={(event) => setTargetJobTitle(event.target.value)} placeholder="e.g. Frontend Developer" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="targetJobDescription">Target job description <span>(optional)</span></label>
                    <textarea id="targetJobDescription" value={targetJobDescription} onChange={(event) => setTargetJobDescription(event.target.value)} placeholder="Paste the job description or key requirements..." rows={5} />
                  </div>
                </div>

                {isOptimizing && <div className="ai-loading" role="status"><span className="ai-spinner" aria-hidden="true" /><span>Analyzing and rewriting your resume...</span></div>}
                {optimizationStatus && <p className="ai-success" role="status">{optimizationStatus}</p>}
                {optimizationError && <p className="ai-error" role="alert">{optimizationError}</p>}

                {showOptimized && optimizedData && (
                  <div className="ai-review-actions">
                    <button type="button" className="apply-ai" onClick={handleApplyOptimization}>
                      <Check size={17} /> Apply changes
                    </button>
                    <button type="button" className="keep-original" onClick={handleKeepOriginal}>
                      <Undo2 size={17} /> Keep original
                    </button>
                  </div>
                )}

                {(optimizationSuggestions.length > 0 || optimizationKeywords.length > 0) && (
                  <div className="ai-results">
                    {optimizationKeywords.length > 0 && <div><h3>Relevant keywords</h3><p>{optimizationKeywords.join(" · ")}</p></div>}
                    {optimizationSuggestions.length > 0 && <div><h3>Manual improvements</h3><ul>{optimizationSuggestions.map((suggestion, index) => <li key={index}>{suggestion}</li>)}</ul></div>}
                  </div>
                )}
              </aside>

              <div className="resume-preview-column">
                {showOptimized && <div className="optimization-banner">Previewing AI version — apply changes only if you're happy with it.</div>}
                <ResumePreview resumeData={previewData} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Builder;
