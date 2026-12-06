function PersonalInfoForm({ resumeData, setResumeData }) {
  // Get personal information from the parent component
  const formData = resumeData.personalInfo;

  // Update form data whenever an input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setResumeData((previousData) => ({
      ...previousData,
      personalInfo: {
        ...previousData.personalInfo,
        [name]: value,
      },
    }));
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="personal-info-form">
      <div className="form-heading">
        <h2>Personal information</h2>
        <p>Start with the essentials—because first impressions deserve excellent details.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="firstName">First name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="e.g. John"
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="e.g. Doe"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobTitle">Professional title</label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            placeholder="e.g. Software Engineer"
            value={formData.jobTitle}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="+234..."
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            placeholder="e.g. Ibadan, Nigeria"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="linkedin">LinkedIn URL</label>
          <input
            type="url"
            id="linkedin"
            name="linkedin"
            placeholder="https://linkedin.com/in/..."
            value={formData.linkedin}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="x">X URL <span>(optional)</span></label>
          <input
            type="url"
            id="x"
            name="x"
            placeholder="https://x.com/your-username"
            value={formData.x || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="instagram">Instagram URL <span>(optional)</span></label>
          <input
            type="url"
            id="instagram"
            name="instagram"
            placeholder="https://instagram.com/your-username"
            value={formData.instagram || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="github">GitHub URL <span>(optional)</span></label>
          <input
            type="url"
            id="github"
            name="github"
            placeholder="https://github.com/your-username"
            value={formData.github || ""}
            onChange={handleChange}
          />
        </div>
      </form>

      <div className="form-preview">
        <h3>Form data preview</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

export default PersonalInfoForm;
