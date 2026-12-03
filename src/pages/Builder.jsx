
import { useState } from "react";
import html2pdf from "html2pdf.js";

import PersonalInfoForm from "./PersonalInfoForm";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import SkillsForm from "./SkillsForm";
import ProjectsForm from "./ProjectsForm";
import ResumePreview from "./ResumePreview";

import "../styles/Builder.css";

function Builder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  const [resumeData, setResumeData] = useState({
    personalInfo: {
      firstName: "",
      lastName: "",
      jobTitle: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
  });

  const steps = [
    {
      title: "Personal Information",
      component: PersonalInfoForm,
    },
    {
      title: "Education",
      component: EducationForm,
    },
    {
      title: "Work Experience",
      component: ExperienceForm,
    },
    {
      title: "Skills",
      component: SkillsForm,
    },
    {
      title: "Projects",
      component: ProjectsForm,
    },
  ];

  const CurrentStepComponent = steps[currentStep].component;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((previousStep) => previousStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((previousStep) => previousStep - 1);
    }
  };

  const handleSubmit = () => {
    setShowPreview(true);
  };

  const handleEdit = () => {
    setShowPreview(false);
    setCurrentStep(0);
  };

  // DOWNLOAD RESUME AS PDF
  const handleDownload = () => {
    const resume = document.getElementById("resume-to-download");

    if (!resume) {
      alert("Resume not found!");
      return;
    }

    const options = {
      margin: 10,
      filename: "my-resume.pdf",
      image: {
        type: "jpeg",
        quality: 0.98,
      },
      html2canvas: {
        scale: 2,
        useCORS: true,
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },
    };

    html2pdf().set(options).from(resume).save();
  };

  return (
    <div className="builder-container">
      {!showPreview ? (
        <>
          <div className="builder-header">
            <h1>Build Your Resume</h1>
            <p>{steps[currentStep].title}</p>
          </div>

          <div className="builder-progress">
            Step {currentStep + 1} of {steps.length}
          </div>

          <div className="builder-form">
            <CurrentStepComponent
              resumeData={resumeData}
              setResumeData={setResumeData}
            />
          </div>

          <div className="step-navigation">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </button>

            {currentStep < steps.length - 1 ? (
              <button type="button" onClick={handleNext}>
                Next
              </button>
            ) : (
              <button type="button" onClick={handleSubmit}>
                Generate CV
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="preview-container">
          <div className="preview-actions">
            <button type="button" onClick={handleEdit}>
              Edit Resume
            </button>

            <button type="button" onClick={handleDownload}>
              Download PDF
            </button>
          </div>

          <ResumePreview resumeData={resumeData} />
        </div>
      )}
    </div>
  );
}

export default Builder;
