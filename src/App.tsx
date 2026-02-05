import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import logo from "./assets/bpl-logo.png";

function App() {
  return (
    <BrowserRouter>
      <nav style={styles.navbar}>
        <div style={styles.container}>
          {/* Logo */}
          <img src={logo} alt="BPL Logo" style={styles.logo} />

          {/* Menu */}
          <div style={styles.links}>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/services" style={styles.link}>Services</Link>
            <Link to="/contact" style={styles.link}>Contact</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

const styles = {
  navbar: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    width: "100%",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e5e5e5",
    zIndex: 1000,
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "14px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    height: "38px",
  },
  links: {
    display: "flex",
    gap: "28px",
  },
  link: {
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: 600,
    color: "#222",
  },
};

export default App;
