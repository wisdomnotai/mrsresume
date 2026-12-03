import { useState } from "react";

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
        <p>Add the skills that demonstrate what you can do.</p>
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

        <button type="submit">Add skill</button>
        {skillMessage && <p className="inline-form-message" role="status">{skillMessage}</p>}
      </form>

      <div className="skills-preview">
        <h3>Added skills</h3>

        {resumeData.skills.length === 0 ? (
          <p>No skills added yet.</p>
        ) : (
          <ul>
            {resumeData.skills.map((item, index) => (
              <li key={index}>
                {item}

                <button
                  type="button"
                  onClick={() => handleDelete(index)}
                >
                  Remove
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