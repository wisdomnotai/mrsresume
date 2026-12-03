
import { useState } from "react";
import PersonalInfoForm from "../components/PersonalInfoForm";
import EducationForm from "../components/EducationForm";
import ExperienceForm from "../components/ExperienceForm";
import SkillsForm from "../components/SkillsForm";
import ProjectsForm from "../components/ProjectsForm";
import ResumePreview from "../components/ResumePreview";
import "../styles/Builder.css";

function Builder() {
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

  return (
    <main className="builder">
      <h1>Build your resume</h1>

      <PersonalInfoForm
        resumeData={resumeData}
        setResumeData={setResumeData}
      />

      <EducationForm
        resumeData={resumeData}
        setResumeData={setResumeData}
      />

      <ExperienceForm
        resumeData={resumeData}
        setResumeData={setResumeData}
      />
      <SkillsForm
    resumeData={resumeData}
    setResumeData={setResumeData}
    />
    <ProjectsForm
  resumeData={resumeData}
  setResumeData={setResumeData}
/>
<ResumePreview resumeData={resumeData} />
    </main>
  );
}

export default Builder;
