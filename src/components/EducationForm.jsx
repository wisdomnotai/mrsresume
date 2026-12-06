import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

function EducationForm({ resumeData, setResumeData }) {
  // Store the current education form inputs
  const [educationForm, setEducationForm] = useState({
    school: "",
    degree: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
  });

  // Track which education record is being edited
  const [editingIndex, setEditingIndex] = useState(null);

  // Error message for education form validation
  const [educationError, setEducationError] = useState("");

  // Update form inputs whenever the user types
  const handleChange = (event) => {
    const { name, value } = event.target;

    setEducationForm((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Add a new education record or update an existing one
  const handleSubmit = (event) => {
    event.preventDefault();

    // Basic validation to check for empty required fields
    if (!educationForm.school || !educationForm.degree || !educationForm.fieldOfStudy || !educationForm.startDate) {
      setEducationError("Please fill in all required fields.");
      return;
    } else {
      setEducationError("");
    }

    setResumeData((previousData) => {
      const updatedEducation = [...previousData.education];

      if (editingIndex !== null) {
        updatedEducation[editingIndex] = { ...educationForm };
      } else {
        updatedEducation.push({ ...educationForm });
      }

      return {
        ...previousData,
        education: updatedEducation,
      };
    });

    // Reset the form
    setEducationForm({
      school: "",
      degree: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
    });

    setEditingIndex(null);
  };

  // Delete an education record
  const handleDelete = (indexToDelete) => {
    setResumeData((previousData) => ({
      ...previousData,
      education: previousData.education.filter(
        (_, index) => index !== indexToDelete
      ),
    }));

    // Reset the form if the deleted record was being edited
    if (editingIndex === indexToDelete) {
      setEducationForm({
        school: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
      });

      setEditingIndex(null);
    }
  };

  // Load an existing record into the form for editing
  const handleEdit = (index) => {
    setEducationForm({ ...resumeData.education[index] });
    setEditingIndex(index);
  };

  return (
    <div className="education-form">
      <div className="form-heading">
        <h2>Education</h2>
        <p>Show the learning that shaped you—degrees, diplomas, and all.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="school">School / Institution</label>
          <input
            type="text"
            id="school"
            name="school"
            placeholder="e.g. University of Ibadan"
            value={educationForm.school}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="degree">Degree / Qualification</label>
          <input
            type="text"
            id="degree"
            name="degree"
            placeholder="e.g. BSc"
            value={educationForm.degree}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="fieldOfStudy">Field of study</label>
          <input
            type="text"
            id="fieldOfStudy"
            name="fieldOfStudy"
            placeholder="e.g. Sociology"
            value={educationForm.fieldOfStudy}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate">Start date</label>
          <input
            type="month"
            id="startDate"
            name="startDate"
            value={educationForm.startDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate">End date</label>
          <input
            type="month"
            id="endDate"
            name="endDate"
            value={educationForm.endDate}
            onChange={handleChange}
          />
        </div>

        {educationError && <p className="error-message">{educationError}</p>}

        <button type="submit" className="form-primary-action">
          <Plus size={17} />
          {editingIndex !== null ? "Update education" : "Add education"}
        </button>
      </form>

      <div className="education-preview">
        <h3>Added education</h3>

        {resumeData.education.length === 0 ? (
          <p>No education added yet. Your learning story starts here.</p>
        ) : (
          resumeData.education.map((item, index) => (
            <div key={index}>
              <h4>{item.school}</h4>
              <p>
                {item.degree} in {item.fieldOfStudy}
              </p>
              <p>
                {item.startDate} - {item.endDate || "Present"}
              </p>

              <button
                type="button"
                onClick={() => handleEdit(index)}
                className="icon-button"
                aria-label={`Edit ${item.school}`}
                title="Edit"
              >
                <Pencil size={16} />
              </button>

              <button
                type="button"
                onClick={() => handleDelete(index)}
                className="icon-button danger-icon-button"
                aria-label={`Delete ${item.school}`}
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EducationForm;
