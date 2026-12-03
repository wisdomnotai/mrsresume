
import { useState } from "react";

import PersonalInfoForm from "../components/PersonalInfoForm";
import EducationForm from "../components/EducationForm";
import ExperienceForm from "../components/ExperienceForm";
import SkillsForm from "../components/SkillsForm";
import ProjectsForm from "../components/ProjectsForm";
import ResumePreview from "../components/ResumePreview";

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
      component: (
        <PersonalInfoForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />
      ),
    },
    {
      title: "Education",
      component: (
        <EducationForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />
      ),
    },
    {
      title: "Work Experience",
      component: (
        <ExperienceForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />
      ),
    },
    {
      title: "Skills",
      component: (
        <SkillsForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />
      ),
    },
    {
      title: "Projects",
      component: (
        <ProjectsForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />
      ),
    },
  ];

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

  return (
    <main className="builder">
      <h1>Build your resume</h1>

      {!showPreview ? (
        <>
          {/* Progress indicator */}
          <div className="progress-container">
            <p>
              Step {currentStep + 1} of {steps.length}
            </p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          {/* Current form */}
          <h2>{steps[currentStep].title}</h2>

          {steps[currentStep].component}

          {/* Navigation */}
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
                Generate Resume
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <ResumePreview resumeData={resumeData} />

          <button type="button" onClick={handleEdit}>
            Edit Resume
          </button>
        </>
      )}
    </main>
  );
}

export default Builder;
