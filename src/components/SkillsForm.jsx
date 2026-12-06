import { useState } from "react";
import { Plus, X } from "lucide-react";

function SkillsForm({ resumeData, setResumeData }) {
  const [skill, setSkill] = useState("");
  const [skillMessage, setSkillMessage] = useState("");

  // Add a skill to the resume
  const handleSubmit = (event) => {
    event.preventDefault();

    const newSkill = skill.trim();

    // Prevent empty or duplicate skills
    if (!newSkill) return;

    const alreadyExists = resumeData.skills.some(
      (existingSkill) =>
        existingSkill.toLowerCase() === newSkill.toLowerCase()
    );

    if (alreadyExists) {
      setSkillMessage("This skill has already been added.");
      return;
    }

    setSkillMessage("");

    setResumeData((previousData) => ({
      ...previousData,
      skills: [...previousData.skills, newSkill],
    }));

    setSkill("");
  };

  // Remove a skill
  const handleDelete = (indexToDelete) => {
    setResumeData((previousData) => ({
      ...previousData,
      skills: previousData.skills.filter(
        (_, index) => index !== indexToDelete
      ),
    }));
  };

  return (
    <section className="skills-form">
      <div className="form-heading">
        <h2>Skills</h2>
        <p>Collect the abilities that make the right recruiter sit up and pay attention.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="skill">Skill</label>

          <input
            type="text"
            id="skill"
            name="skill"
            placeholder="e.g. JavaScript"
            value={skill}
            onChange={(event) => setSkill(event.target.value)}
          />
        </div>

        <button type="submit" className="form-primary-action">
          <Plus size={17} />
          Add skill
        </button>
        {skillMessage && <p className="inline-form-message" role="status">{skillMessage}</p>}
      </form>

      <div className="skills-preview">
        <h3>Added skills</h3>

        {resumeData.skills.length === 0 ? (
          <p>No skills added yet. Add the things you do exceptionally well.</p>
        ) : (
          <ul>
            {resumeData.skills.map((item, index) => (
              <li key={index}>
                {item}

                <button
                  type="button"
                  onClick={() => handleDelete(index)}
                  className="skill-remove-button"
                  aria-label={`Remove ${item}`}
                  title="Remove skill"
                >
                  <X size={13} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default SkillsForm;