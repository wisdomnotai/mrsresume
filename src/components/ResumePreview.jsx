
function ResumePreview({ resumeData }) {
  const { personalInfo, education, experience, skills, projects } =
    resumeData;

  return (
    <section className="resume-preview">
      {/* Resume header */}
      <header className="resume-header">
        <h1>
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>

        <h2>{personalInfo.jobTitle}</h2>

        <div className="resume-contact">
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`}>
              {personalInfo.email}
            </a>
          )}

          {personalInfo.phone && (
            <a href={`tel:${personalInfo.phone}`}>
              {personalInfo.phone}
            </a>
          )}

          {personalInfo.location && (
            <span>{personalInfo.location}</span>
          )}

          {personalInfo.linkedin && (
            <a
              href={
                personalInfo.linkedin.startsWith("http")
                  ? personalInfo.linkedin
                  : `https://${personalInfo.linkedin}`
              }
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          )}
        </div>
      </header>

      {/* Work experience */}
      {experience.length > 0 && (
        <section className="resume-section">
          <h3>Professional Experience</h3>

          {experience.map((item, index) => (
            <article key={index} className="resume-item">
              <div className="resume-item-header">
                <h4>{item.jobTitle}</h4>
                <span>
                  {item.startDate} – {item.endDate || "Present"}
                </span>
              </div>

              <p className="resume-subtitle">
                {item.company}
                {item.location && ` | ${item.location}`}
              </p>

              {item.description && (
                <p className="resume-description">
                  {item.description}
                </p>
              )}
            </article>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="resume-section">
          <h3>Education</h3>

          {education.map((item, index) => (
            <article key={index} className="resume-item">
              <div className="resume-item-header">
                <h4>{item.school}</h4>
                <span>
                  {item.startDate} – {item.endDate || "Present"}
                </span>
              </div>

              <p className="resume-subtitle">
                {item.degree}
                {item.fieldOfStudy && ` in ${item.fieldOfStudy}`}
              </p>
            </article>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="resume-section">
          <h3>Skills</h3>

          <p className="resume-skills">
            {skills.join(" • ")}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="resume-section">
          <h3>Projects</h3>

          {projects.map((project, index) => (
            <article key={index} className="resume-item">
              <h4>{project.name}</h4>

              {project.description && (
                <p className="resume-description">
                  {project.description}
                </p>
              )}

              {project.technologies && (
                <p className="resume-subtitle">
                  Technologies: {project.technologies}
                </p>
              )}

              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project
                </a>
              )}
            </article>
          ))}
        </section>
      )}
    </section>
  );
}

export default ResumePreview;
