import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

function ExperienceForm({ resumeData, setResumeData }) {
  const emptyExperience = {
    company: "",
    jobTitle: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
  };

  const [experienceForm, setExperienceForm] = useState(emptyExperience);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setExperienceForm((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setResumeData((previousData) => {
      const updatedExperience = [...previousData.experience];

      if (editingIndex !== null) {
        updatedExperience[editingIndex] = { ...experienceForm };
      } else {
        updatedExperience.push({ ...experienceForm });
      }

      return {
        ...previousData,
        experience: updatedExperience,
      };
    });

    setExperienceForm(emptyExperience);
    setEditingIndex(null);
  };

  const handleEdit = (index) => {
    setExperienceForm({ ...resumeData.experience[index] });
    setEditingIndex(index);
  };

  const handleDelete = (indexToDelete) => {
    setResumeData((previousData) => ({
      ...previousData,
      experience: previousData.experience.filter(
        (_, index) => index !== indexToDelete
      ),
    }));

    if (editingIndex === indexToDelete) {
      setExperienceForm(emptyExperience);
      setEditingIndex(null);
    }
  };

  return (
    <section className="experience-form">
      <div className="form-heading">
        <h2>Work Experience</h2>
        <p>Tell the story behind the job title. The impact is the interesting part.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="company">Company / Organization</label>
          <input
            type="text"
            id="company"
            name="company"
            placeholder="e.g. Google"
            value={experienceForm.company}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobTitle">Job title</label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            placeholder="e.g. Software Engineer"
            value={experienceForm.jobTitle}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            placeholder="e.g. Lagos, Nigeria"
            value={experienceForm.location}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="experienceStartDate">Start date</label>
          <input
            type="month"
            id="experienceStartDate"
            name="startDate"
            value={experienceForm.startDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="experienceEndDate">End date</label>
          <input
            type="month"
            id="experienceEndDate"
            name="endDate"
            value={experienceForm.endDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Responsibilities and achievements</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe your responsibilities and achievements..."
            value={experienceForm.description}
            onChange={handleChange}
            rows={5}
          />
        </div>

        <button type="submit" className="form-primary-action">
          <Plus size={17} />
          {editingIndex !== null ? "Update experience" : "Add experience"}
        </button>
      </form>

      <div className="experience-preview">
        <h3>Added experience</h3>

        {resumeData.experience.length === 0 ? (
          <p>No work experience added yet.</p>
        ) : (
          resumeData.experience.map((item, index) => (
            <div key={index}>
              <h4>{item.jobTitle}</h4>
              <p>{item.company} {item.location && `· ${item.location}`}</p>
              <p>{item.startDate} - {item.endDate || "Present"}</p>
              <p>{item.description}</p>

              <button type="button" onClick={() => handleEdit(index)} className="icon-button" aria-label={`Edit ${item.jobTitle}`} title="Edit">
                <Pencil size={16} />
              </button>

              <button type="button" onClick={() => handleDelete(index)} className="icon-button danger-icon-button" aria-label={`Delete ${item.jobTitle}`} title="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default ExperienceForm;
