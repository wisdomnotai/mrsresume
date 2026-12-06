import { useState } from "react";
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";

function ProjectsForm({ resumeData, setResumeData }) {
  const emptyProject = {
    name: "",
    description: "",
    technologies: "",
    projectUrl: "",
  };

  const [projectForm, setProjectForm] = useState(emptyProject);
  const [editingIndex, setEditingIndex] = useState(null);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setProjectForm((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Add or update a project
  const handleSubmit = (event) => {
    event.preventDefault();

    setResumeData((previousData) => {
      const updatedProjects = [...previousData.projects];

      if (editingIndex !== null) {
        updatedProjects[editingIndex] = { ...projectForm };
      } else {
        updatedProjects.push({ ...projectForm });
      }

      return {
        ...previousData,
        projects: updatedProjects,
      };
    });

    setProjectForm({ ...emptyProject });
    setEditingIndex(null);
  };

  // Edit an existing project
  const handleEdit = (index) => {
    setProjectForm({ ...resumeData.projects[index] });
    setEditingIndex(index);
  };

  // Delete a project
  const handleDelete = (indexToDelete) => {
    setResumeData((previousData) => ({
      ...previousData,
      projects: previousData.projects.filter(
        (_, index) => index !== indexToDelete
      ),
    }));

    if (editingIndex === indexToDelete) {
      setProjectForm({ ...emptyProject });
      setEditingIndex(null);
    }
  };

  return (
    <section className="projects-form">
      <div className="form-heading">
        <h2>Projects</h2>
        <p>Give your best work a spotlight. The project, the problem, and your part.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="projectName">Project name</label>
          <input
            type="text"
            id="projectName"
            name="name"
            placeholder="e.g. Student Management System"
            value={projectForm.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="projectDescription">Project description</label>
          <textarea
            id="projectDescription"
            name="description"
            placeholder="Describe what the project does and what you contributed..."
            value={projectForm.description}
            onChange={handleChange}
            rows={5}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="technologies">Technologies used</label>
          <input
            type="text"
            id="technologies"
            name="technologies"
            placeholder="e.g. React, Python, FastAPI"
            value={projectForm.technologies}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="projectUrl">Project URL</label>
          <input
            type="url"
            id="projectUrl"
            name="projectUrl"
            placeholder="https://github.com/username/project"
            value={projectForm.projectUrl}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="form-primary-action">
          <Plus size={17} />
          {editingIndex !== null ? "Update project" : "Add project"}
        </button>
      </form>

      <div className="projects-preview">
        <h3>Added projects</h3>

        {resumeData.projects.length === 0 ? (
          <p>No projects added yet.</p>
        ) : (
          resumeData.projects.map((project, index) => (
            <div key={index}>
              <h4>{project.name}</h4>
              <p>{project.description}</p>
              <p>Technologies: {project.technologies || "Not specified"}</p>

              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link-icon"
                  aria-label={`View ${project.name}`}
                  title="View project"
                >
                  <ExternalLink size={16} />
                </a>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => handleEdit(index)}
                  className="icon-button"
                  aria-label={`Edit ${project.name}`}
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(index)}
                  className="icon-button danger-icon-button"
                  aria-label={`Delete ${project.name}`}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default ProjectsForm;