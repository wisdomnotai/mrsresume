function PersonalInfoForm() {
  return (
    <div className="personal-info-form">
      <div className="form-heading">
        <h2>Personal information</h2>
        <p>Let's start with some basic information about you.</p>
      </div>

      <form>
        <div className="form-group">
          <label htmlFor="firstName">First name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="e.g. John"
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="e.g. Doe"
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobTitle">Professional title</label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            placeholder="e.g. Software Engineer"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="john@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="+234..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            placeholder="e.g. Ibadan, Nigeria"
          />
        </div>

        <div className="form-group">
          <label htmlFor="linkedin">LinkedIn URL</label>
          <input
            type="url"
            id="linkedin"
            name="linkedin"
            placeholder="https://linkedin.com/in/..."
          />
        </div>

        <button type="submit">Continue</button>
      </form>
    </div>
  );
}

export default PersonalInfoForm;