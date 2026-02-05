import { useEffect, useState } from "react";
import slide1 from "../assets/slide1.png";
import slide2 from "../assets/slide2.png";
import slide3 from "../assets/slide3.png";

const slides = [slide1, slide2, slide3];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ marginTop: "72px" }}>
      {/* HERO SLIDER */}
      <section
        style={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(
            rgba(0,0,0,0.6),
            rgba(0,0,0,0.6)
          ), url(${slides[current]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "background-image 1s ease-in-out",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          padding: "40px",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: "850px" }}>
          <h1 style={{ fontSize: "42px", marginBottom: "16px" }}>
            BPL Medical Technologies
          </h1>
          <p style={{ fontSize: "18px", lineHeight: 1.6 }}>
            Delivering modern, scalable, and reliable digital solutions
            for healthcare and enterprise systems.
          </p>
        </div>

        {/* SLIDER DOTS */}
        <div style={dotContainer}>
          {slides.map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrent(index)}
              style={{
                ...dot,
                opacity: current === index ? 1 : 0.4,
                transform: current === index ? "scale(1.2)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section style={sectionStyle}>
        <h2>About Us</h2>
        <p>
          BPL Medical Technologies is a trusted healthcare technology partner
          focused on innovation, quality, and customer satisfaction.
          We build secure and scalable solutions for modern healthcare needs.
        </p>
      </section>

      {/* AWARDS SECTION */}
      <section style={lightSectionStyle}>
        <h2>Awards & Recognition</h2>
        <ul style={listStyle}>
          <li>Healthcare Innovation Award</li>
          <li>Best Medical Technology Provider</li>
          <li>Excellence in Digital Healthcare</li>
        </ul>
      </section>

      {/* GET IN TOUCH SECTION */}
      <section
        style={{
          padding: "80px 20px",
          backgroundColor: "#0e3865",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
          Get In Touch
        </h2>

        <p style={{ maxWidth: "700px", margin: "0 auto 30px", fontSize: "18px" }}>
          Have a question, need support, or want to collaborate with us?
          Our team is ready to help you.
        </p>

        <a
          href="/contact"
          style={{
            display: "inline-block",
            padding: "12px 30px",
            backgroundColor: "#ffffff",
            color: "#0a3d62",
            fontWeight: 600,
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

/* STYLES */
const dotContainer = {
  position: "absolute" as const,
  bottom: "30px",
  display: "flex",
  gap: "10px",
};

const dot = {
  width: "12px",
  height: "12px",
  borderRadius: "50%",
  backgroundColor: "white",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

const sectionStyle = {
  padding: "80px 20px",
  maxWidth: "1000px",
  margin: "0 auto",
  textAlign: "center" as const,
};

const lightSectionStyle = {
  ...sectionStyle,
  backgroundColor: "#f7f9fc",
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  fontSize: "18px",
  lineHeight: 2,
};

export default Home;
