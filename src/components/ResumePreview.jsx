import "../styles/ResumePreview.css";

function ResumePreview({ resumeData }) {
  const { personalInfo, education, experience, skills, projects } =
    resumeData;

  const fullName = [
    personalInfo.firstName,
    personalInfo.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  const formatDescription = (description) => {
    if (!description) return [];

    return description
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  };

  return (
    <article className="resume-preview" id="resume-to-download">
      {/* HEADER */}
      <header className="resume-header">
        <h1>{fullName || "Your Name"}</h1>

        {personalInfo.jobTitle && (
          <p className="resume-job-title">
            {personalInfo.jobTitle}
          </p>
        )}

        <div className="resume-contact">
          {personalInfo.email && (
            <span>{personalInfo.email}</span>
          )}

          {personalInfo.phone && (
            <span>{personalInfo.phone}</span>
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
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          )}

          {personalInfo.x && (
            <a
              href={personalInfo.x.startsWith("http") ? personalInfo.x : `https://${personalInfo.x}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
          )}

          {personalInfo.instagram && (
            <a
              href={personalInfo.instagram.startsWith("http") ? personalInfo.instagram : `https://${personalInfo.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          )}

          {personalInfo.github && (
            <a
              href={personalInfo.github.startsWith("http") ? personalInfo.github : `https://${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          )}
        </div>
      </header>

      {/* EXPERIENCE */}
      {experience.length > 0 && (
        <section className="resume-section">
          <h2>PROFESSIONAL EXPERIENCE</h2>

          {experience.map((item, index) => (
            <div className="resume-item" key={index}>
              <div className="resume-item-heading">
                <h3>{item.jobTitle}</h3>
                <span>
                  {item.startDate} – {item.endDate || "Present"}
                </span>
              </div>

              <p className="resume-company">
                {item.company}
                {item.location && ` | ${item.location}`}
              </p>

              {formatDescription(item.description).length > 0 && (
                <ul>
                  {formatDescription(item.description).map(
                    (line, bulletIndex) => (
                      <li key={bulletIndex}>{line}</li>
                    )
                  )}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* EDUCATION */}
      {education.length > 0 && (
        <section className="resume-section">
          <h2>EDUCATION</h2>

          {education.map((item, index) => (
            <div className="resume-item" key={index}>
              <div className="resume-item-heading">
                <h3>{item.school}</h3>
                <span>
                  {item.startDate} – {item.endDate || "Present"}
                </span>
              </div>

              <p className="resume-company">
                {item.degree}
                {item.fieldOfStudy && ` in ${item.fieldOfStudy}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* SKILLS */}
      {skills.length > 0 && (
        <section className="resume-section">
          <h2>TECHNICAL SKILLS</h2>

          <p className="resume-skills">
            {skills.join(" | ")}
          </p>
        </section>
      )}

      {/* PROJECTS */}
      {projects.length > 0 && (
        <section className="resume-section">
          <h2>PROJECTS</h2>

          {projects.map((project, index) => (
            <div className="resume-item" key={index}>
              <h3>{project.name}</h3>

              {formatDescription(project.description).length > 0 && (
                <ul>
                  {formatDescription(project.description).map(
                    (line, bulletIndex) => (
                      <li key={bulletIndex}>{line}</li>
                    )
                  )}
                </ul>
              )}

              {project.technologies && (
                <p className="resume-company">
                  Technologies: {project.technologies}
                </p>
              )}

              {project.projectUrl && (
                <p className="resume-company">
                  Project: {project.projectUrl}
                </p>
              )}
            </div>
          ))}
        </section>
      )}
    </article>
  );
}

export default ResumePreview;
