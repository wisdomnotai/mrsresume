
function EducationForm({ resumeData, setResumeData }) {
  const education = resumeData.education;

  const [educationForm, setEducationForm] = React.useState({
    school: "",
    degree: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
  });

  return (
    <div className="education-form">
      <div className="form-heading">
        <h2>Education</h2>
        <p>Add your educational background.</p>
      </div>
    </div>
  );
}

export default EducationForm;
