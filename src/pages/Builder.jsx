
import { useState } from "react";
import PersonalInfoForm from "../components/PersonalInfoForm";
import EducationForm from "../components/EducationForm";
import ExperienceForm from "../components/ExperienceForm";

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
    </main>
  );
}

export default Builder;
