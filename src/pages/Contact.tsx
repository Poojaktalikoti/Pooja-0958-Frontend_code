import { useState } from "react";

const Contact = () => {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [feedback, setFeedback] = useState({
    experience: "",
    comments: "",
  });

  const handleContactChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleFeedbackChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you. We will get back to you shortly.");
    setContact({ name: "", email: "", message: "" });
    setFeedback({ experience: "", comments: "" });
  };

  return (
    <div
      style={{
        marginTop: "72px",
        minHeight: "100vh",
        backgroundColor: "#f7f9fc",
        padding: "80px 20px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", marginBottom: "50px", color: "#0a3d62" }}>
          Contact Us
        </h1>

        <div style={grid}>
          {/* LEFT: ADDRESS & INFO */}
          <div style={infoBox}>
            <h2>Registered Office</h2>
            <p>
              <strong>BPL MEDICAL TECHNOLOGIES PVT LTD</strong><br />
              No 4, Prestige Emerald, 5th Floor,<br />
              Madras Bank Road,<br />
              Bangalore – 560 001
            </p>

            <p style={{ marginTop: "20px" }}>
              <strong>Phone</strong><br />
              Contact our Call Centre: <br />
              <span style={{ color: "#0a3d62", fontWeight: 600 }}>
                1800 425 2355
              </span>
            </p>

            <p style={{ marginTop: "20px" }}>
              <strong>Email</strong><br />
              <a
                href="mailto:sales.medical@bpl.in"
                style={{ color: "#0a3d62", textDecoration: "none", fontWeight: 600 }}
              >
                sales.medical@bpl.in
              </a>
            </p>
          </div>

          {/* RIGHT: FORMS */}
          <form onSubmit={handleSubmit} style={formCard}>
            {/* CONTACT FORM */}
            <h2>Contact Form</h2>

            <label style={label}>Name</label>
            <input
              name="name"
              value={contact.name}
              onChange={handleContactChange}
              required
              style={input}
            />

            <label style={label}>Email</label>
            <input
              type="email"
              name="email"
              value={contact.email}
              onChange={handleContactChange}
              required
              style={input}
            />

            <label style={label}>Message</label>
            <textarea
              name="message"
              rows={3}
              value={contact.message}
              onChange={handleContactChange}
              style={input}
            />

            {/* FEEDBACK FORM */}
            <h3 style={{ marginTop: "30px" }}>Feedback</h3>

            <label style={label}>Your Experience</label>
            <input
              name="experience"
              value={feedback.experience}
              onChange={handleFeedbackChange}
              placeholder="Good / Average / Excellent"
              style={input}
            />

            <label style={label}>Comments</label>
            <textarea
              name="comments"
              rows={3}
              value={feedback.comments}
              onChange={handleFeedbackChange}
              style={input}
            />

            <button type="submit" style={button}>
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ---------- STYLES ---------- */

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "40px",
};

const infoBox = {
  backgroundColor: "#ffffff",
  padding: "32px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  lineHeight: 1.8,
};

const formCard = {
  backgroundColor: "#ffffff",
  padding: "32px",
  borderRadius: "12px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
};

const label = {
  display: "block",
  marginTop: "14px",
  marginBottom: "6px",
  fontWeight: 600,
  fontSize: "14px",
};

const input = {
  width: "100%",
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #e5e7eb",
  fontSize: "14px",
};

const button = {
  marginTop: "24px",
  width: "100%",
  padding: "12px",
  backgroundColor: "#0a3d62",
  color: "#ffffff",
  border: "none",
  borderRadius: "6px",
  fontWeight: 600,
  cursor: "pointer",
};

export default Contact;
