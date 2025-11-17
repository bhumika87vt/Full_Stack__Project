import React, { useState } from "react";
import axios from "axios";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [about, setAbout] = useState("");
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");

  const addSkill = () => {
    if (!skillInput.trim()) return;
    setSkills([...skills, skillInput.trim()]);
    setSkillInput("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, email, about, skills, projectTitle, description, link };
    console.log("Sending:", payload);
    try {
      const res = await axios.post("http://localhost:5000/api/form", payload, {
        headers: { "Content-Type": "application/json" },
      });
      alert(res.data.message);
      setName("");
      setEmail("");
      setAbout("");
      setSkills([]);
      setProjectTitle("");
      setDescription("");
      setLink("");
    } catch (err) {
      console.error("Error:", err);
      alert("Form submit failed");
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "2rem auto", fontFamily: "Arial" }}>
      <h2>Submit Your Project</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <textarea
          placeholder="About You"
          value={about}
          onChange={(e) => setAbout(e.target.value)}
          rows="4"
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", resize: "vertical" }}
        />
        <div>
          <input
            placeholder="Add Skill"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "70%" }}
          />
          <button type="button" onClick={addSkill} style={{ marginLeft: 15, padding: "10px 15px" }}>
            Add Skill
          </button>
        </div>
        <div>
          {skills.map((skill, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                background: "#556cd6",
                color: "white",
                borderRadius: 12,
                padding: "6px 12px",
                margin: 4,
              }}
            >
              {skill}
            </span>
          ))}
        </div>
        <input
          placeholder="Project Title"
          value={projectTitle}
          onChange={(e) => setProjectTitle(e.target.value)}
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", resize: "vertical" }}
        />
        <input
          placeholder="Project Link (Optional)"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#556cd6",
            color: "white",
            padding: 10,
            borderRadius: 8,
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Form;
