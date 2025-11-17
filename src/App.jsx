import React, { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    about: "",
    skills: [],
    skillInput: "",
    projects: [],
    projectTitle: "",
    description: "",
    link: ""
  });

  const [view, setView] = useState("form");

  // Input change handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add skill
  const addSkill = () => {
    if (form.skillInput.trim() !== "") {
      setForm({
        ...form,
        skills: [...form.skills, form.skillInput.trim()],
        skillInput: ""
      });
    }
  };

  // Add project
  const addProject = () => {
    if (form.projectTitle !== "" && form.description !== "") {
      setForm({
        ...form,
        projects: [
          ...form.projects,
          {
            title: form.projectTitle,
            description: form.description,
            link: form.link
          }
        ],
        projectTitle: "",
        description: "",
        link: ""
      });
    }
  };

  // Switch view handlers
  const handlePreview = (e) => {
    e.preventDefault();
    setView("preview");
  };

  const handleSave = (e) => {
    e.preventDefault();
    setView("final");
  };

  const goBack = () => setView("form");

  // Styles
  const containerStyle = {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0f4ff 10%, #ffffff 90%)",
    display: "flex",
    justifyContent: "center",
    alignItems: view === "final" ? "flex-start" : "center",
    padding: "40px",
    boxSizing: "border-box"
  };

  // Form container with equal margin on all sides and max width for neatness
  const formContainerStyle = {
    width: "450px",
    margin: "auto",
    background: "#fff",
    padding: "40px 45px",
    borderRadius: "18px",
    boxShadow: "0 16px 38px rgba(0, 0, 50, 0.12)",
    transition: "all 0.4s ease-in-out"
  };

  const headerStyle = {
    textAlign: "center",
    color: "#2c3e8f",
    fontWeight: "800",
    fontSize: "30px",
    marginBottom: "25px",
    letterSpacing: "1.1px"
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    margin: "14px 0 22px 0",
    borderRadius: "14px",
    border: "1.6px solid #dce3fc",
    fontSize: "17px",
    fontWeight: "500",
    color: "#3c4a89",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease"
  };

  // Focus styling with subtle glow
  const onFocusStyle = {
    borderColor: "#536dfe",
    boxShadow: "0 0 10px 2px #536dfeaa"
  };

  const buttonBase = {
    backgroundColor: "#536dfe",
    color: "#fff",
    padding: "16px 34px",
    border: "none",
    borderRadius: "18px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "17px",
    letterSpacing: "0.9px",
    marginTop: "20px",
    width: "100%",
    transition: "background-color 0.3s ease"
  };

  const buttonHover = {
    backgroundColor: "#3949ab"
  };

  const skillTag = {
    display: "inline-block",
    background: "linear-gradient(45deg, #536dfe, #7688ff)",
    color: "#fff",
    padding: "9px 20px",
    borderRadius: "30px",
    fontSize: "16px",
    margin: "8px 12px 8px 0",
    userSelect: "none",
    fontWeight: "700",
    boxShadow: "0 3px 15px rgba(83, 109, 254, 0.75)"
  };

  const portfolioCard = {
    background: "white",
    borderRadius: "22px",
    boxShadow: "0 18px 46px rgba(83, 109, 254, 0.18)",
    padding: "36px 40px",
    margin: "30px auto",
    maxWidth: "700px",
    color: "#172b75",
    fontWeight: "700",
    fontSize: "20px",
    lineHeight: "1.35",
    transition: "transform 0.4s ease, box-shadow 0.4s ease",
    cursor: "default"
  };

  const portfolioCardHover = {
    transform: "translateY(-18px) scale(1.04)",
    boxShadow: "0 36px 72px rgba(83, 109, 254, 0.35)"
  };

  const projectTitle = {
    fontSize: "28px",
    fontWeight: "900",
    color: "#2e38aa",
    marginBottom: "18px",
    letterSpacing: "0.8px"
  };

  const projectDesc = {
    fontSize: "18px",
    color: "#4a57b3",
    fontWeight: "600",
    marginBottom: "26px"
  };

  const linkStyle = {
    color: "#536dfe",
    fontWeight: "700",
    fontSize: "17px",
    textDecoration: "none"
  };

  const [hoveredCard, setHoveredCard] = useState(null);

  // Helper input focus management
  const handleFocus = (e) => {
    Object.assign(e.target.style, onFocusStyle);
  };
  const handleBlur = (e) => {
    Object.assign(e.target.style, { borderColor: "#dce3fc", boxShadow: "none" });
  };

  return (
    <div style={containerStyle}>
      {view === "form" && (
        <div style={formContainerStyle}>
          <h2 style={headerStyle}>Create Your Portfolio</h2>
          <form>
            <input
              style={inputStyle}
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            <input
              style={inputStyle}
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            <textarea
              style={{ ...inputStyle, resize: "vertical", height: 90 }}
              name="about"
              placeholder="About You"
              value={form.about}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            <div style={{ marginBottom: "26px" }}>
              <input
                style={{ ...inputStyle, width: "65%", marginRight: "10px" }}
                type="text"
                name="skillInput"
                placeholder="Add a Skill"
                value={form.skillInput}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
              <button
                type="button"
                style={buttonBase}
                onClick={addSkill}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHover.backgroundColor)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonBase.backgroundColor)}
              >
                Add Skill
              </button>
            </div>
            <div>
              {form.skills.map((skill, index) => (
                <span key={index} style={skillTag}>
                  {skill}
                </span>
              ))}
            </div>
            <input
              style={inputStyle}
              type="text"
              name="projectTitle"
              placeholder="Project Title"
              value={form.projectTitle}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            <textarea
              style={{ ...inputStyle, resize: "vertical", height: 75 }}
              name="description"
              placeholder="Project Description"
              value={form.description}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            <input
              style={inputStyle}
              type="url"
              name="link"
              placeholder="Project Link (optional)"
              value={form.link}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />

            <button
              type="button"
              style={buttonBase}
              onClick={addProject}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHover.backgroundColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonBase.backgroundColor)}
            >
              Add Project
            </button>
            <button
              style={{ ...buttonBase, marginTop: "30px" }}
              onClick={handlePreview}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHover.backgroundColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonBase.backgroundColor)}
            >
              Preview Portfolio
            </button>
          </form>
        </div>
      )}

      {view === "preview" && (
        <div style={formContainerStyle}>
          <h2 style={headerStyle}>Preview Your Portfolio</h2>
          <div
            style={{
              borderRadius: "18px",
              background: "linear-gradient(135deg, #e4ebff, #f9fbff)",
              padding: "30px",
              boxShadow: "0 12px 35px rgba(83, 109, 254, 0.08)"
            }}
          >
            <h3 style={{ color: "#2c3e8f", fontWeight: "800" }}>{form.name}</h3>
            <p style={{ color: "#536dfe", fontWeight: "600" }}>{form.email}</p>
            <p style={{ marginBottom: "20px", fontWeight: "500", color: "#5b6bc9" }}>{form.about}</p>

            <h4 style={{ color: "#4e5dd0", marginBottom: "12px", fontWeight: "700" }}>Skills</h4>
            <div>
              {form.skills.map((skill, index) => (
                <span key={index} style={skillTag}>
                  {skill}
                </span>
              ))}
            </div>

            <h4 style={{ color: "#4e5dd0", marginTop: "30px", marginBottom: "15px", fontWeight: "700" }}>
              Projects
            </h4>
            {form.projects.length === 0 && <p style={{ color: "#8792cc" }}>No projects added yet.</p>}
            {form.projects.map((proj, idx) => (
              <div key={idx} style={{ marginBottom: "18px" }}>
                <h5 style={{ fontWeight: "700", fontSize: "20px", color: "#4053b3" }}>{proj.title}</h5>
                <p style={{ fontWeight: "500", color: "#5663b4" }}>{proj.description}</p>
                {proj.link && (
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                    View Project
                  </a>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: "30px", textAlign: "center" }}>
            <button
              style={buttonBase}
              onClick={handleSave}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHover.backgroundColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonBase.backgroundColor)}
            >
              Generate Portfolio
            </button>
            &nbsp;&nbsp;
            <button
              style={buttonBase}
              onClick={goBack}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHover.backgroundColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonBase.backgroundColor)}
            >
              Go Back
            </button>
          </div>
        </div>
      )}

      {view === "final" && (
        <div
          style={{
            maxWidth: "900px",
            margin: "50px auto",
            padding: "30px 25px 60px",
            background: "white",
            borderRadius: "22px",
            boxShadow: "0 24px 60px rgba(83, 109, 254, 0.25)",
            textAlign: "center",
            color: "#223366",
            userSelect: "none"
          }}
        >
          <h1
            style={{
              fontSize: "48px",
              fontWeight: "900",
              letterSpacing: "1.5px",
              marginBottom: "24px"
            }}
          >
            {form.name}'s Portfolio
          </h1>
          <p
            style={{
              fontSize: "22px",
              fontWeight: "500",
              color: "#536dfe",
              margin: "0 auto 50px",
              maxWidth: "680px",
              lineHeight: "1.75"
            }}
          >
            {form.about}
          </p>

          <section
            style={{
              marginBottom: "70px",
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "14px"
            }}
          >
            {form.skills.map((skill, i) => (
              <span key={i} style={{ ...skillTag, padding: "10px 26px", fontSize: "18px" }}>
                {skill}
              </span>
            ))}
          </section>

          <section style={{ maxWidth: "700px", margin: "0 auto" }}>
            <h2
              style={{
                fontSize: "32px",
                color: "#4a60df",
                fontWeight: "900",
                letterSpacing: "1px",
                marginBottom: "38px"
              }}
            >
              Projects
            </h2>
            {form.projects.length === 0 && <p style={{ color: "#7b8aff" }}>No projects added.</p>}
            {form.projects.map((proj, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ ...portfolioCard, ...(hoveredCard === i ? portfolioCardHover : {}) }}
              >
                <div style={projectTitle}>{proj.title}</div>
                <div style={projectDesc}>{proj.description}</div>
                {proj.link && (
                  <a href={proj.link} style={linkStyle} target="_blank" rel="noopener noreferrer">
                    Visit Project Link
                  </a>
                )}
              </div>
            ))}
          </section>

          <div style={{ marginTop: "50px" }}>
            <button
              style={{ ...buttonBase, maxWidth: "240px", margin: "0 auto" }}
              onClick={goBack}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHover.backgroundColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonBase.backgroundColor)}
            >
              Edit Portfolio
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
