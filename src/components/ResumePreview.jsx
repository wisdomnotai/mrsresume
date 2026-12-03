
function ResumePreview({ resumeData }) {
  const { personalInfo, education, experience, skills, projects } =
    resumeData;

  return (
    <section className="resume-preview">
      {/* Personal information */}
      <header className="resume-header">
        <h1>
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>

        <h2>{personalInfo.jobTitle}</h2>

        <div className="resume-contact">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}

          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
        </div>
      </header>

      {/* Work experience */}
      {experience.length > 0 && (
        <section className="resume-section">
          <h3>Work Experience</h3>

          {experience.map((item, index) => (
            <div key={index} className="resume-item">
              <h4>{item.jobTitle}</h4>
              <p>
                {item.company}
                {item.location && ` | ${item.location}`}
              </p>
              <p>
                {item.startDate} - {item.endDate || "Present"}
              </p>
              <p>{item.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="resume-section">
          <h3>Education</h3>

          {education.map((item, index) => (
            <div key={index} className="resume-item">
              <h4>{item.school}</h4>
              <p>
                {item.degree} in {item.fieldOfStudy}
              </p>
              <p>
                {item.startDate} - {item.endDate || "Present"}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="resume-section">
          <h3>Skills</h3>

          <p>{skills.join(" • ")}</p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="resume-section">
          <h3>Projects</h3>

          {projects.map((project, index) => (
            <div key={index} className="resume-item">
              <h4>{project.name}</h4>
              <p>{project.description}</p>
              <p>Technologies: {project.technologies}</p>

              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project
                </a>
              )}
            </div>
          ))}
        </section>
      )}
    </section>
  );
}

export default ResumePreview;
