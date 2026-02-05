const Services = () => {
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
        <h1 style={{ textAlign: "center", marginBottom: "50px" }}>
          Company Policies
        </h1>

        <div style={gridStyle}>
          {/* HR POLICIES */}
          <PolicyCard
            title="HR Policies"
            pdf="/pdfs/hr-policies.pdf"
            policies={[
              "Employee Code of Conduct",
              "Attendance & Leave Policy",
              "Equal Opportunity Policy",
              "Work From Home Guidelines",
              "Anti-Harassment Policy",
              "Performance Management Policy",
            ]}
          />

          {/* IT POLICIES */}
          <PolicyCard
            title="IT Policies"
            pdf="/pdfs/it-policies.pdf"
            policies={[
              "Information Security Policy",
              "Data Privacy & Protection",
              "Acceptable Use of IT Resources",
              "Password & Access Control",
              "Remote Access Policy",
              "System Backup & Recovery",
            ]}
          />

          {/* ADMIN POLICIES */}
          <PolicyCard
            title="Admin Policies"
            pdf="/pdfs/admin-policies.pdf"
            policies={[
              "Office Safety & Security",
              "Asset & Inventory Management",
              "Travel & Expense Policy",
              "Visitor Management Policy",
              "Facility Usage Guidelines",
              "Emergency Response Procedures",
            ]}
          />
        </div>
      </div>
    </div>
  );
};

/* ---------- REUSABLE POLICY CARD ---------- */

type PolicyCardProps = {
  title: string;
  policies: string[];
  pdf: string;
};

const PolicyCard = ({ title, policies, pdf }: PolicyCardProps) => {
  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) =>
        ((e.currentTarget.style.transform = "translateY(-6px)"),
        (e.currentTarget.style.boxShadow =
          "0 12px 30px rgba(0,0,0,0.15)"))
      }
      onMouseLeave={(e) =>
        ((e.currentTarget.style.transform = "translateY(0)"),
        (e.currentTarget.style.boxShadow =
          "0 8px 20px rgba(0,0,0,0.08)"))
      }
    >
      <h2 style={{ marginBottom: "16px" }}>{title}</h2>

      <ul style={listStyle}>
        {policies.map((policy, index) => (
          <li key={index} style={listItemStyle}>
            <a
              href="#"
              style={linkStyle}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "#0a3d62")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "#1f2933")
              }
            >
              <span style={iconStyle}>✔</span>
              {policy}
            </a>
          </li>
        ))}
      </ul>

      {/* DOWNLOAD BUTTON */}
      <a href={pdf} download style={downloadBtn}>
        ⬇ Download {title} PDF
      </a>
    </div>
  );
};

/* ---------- STYLES ---------- */

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "32px",
};

const cardStyle = {
  backgroundColor: "#ffffff",
  padding: "32px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  transition: "all 0.3s ease",
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  marginBottom: "24px",
};

const listItemStyle = {
  marginBottom: "12px",
};

const linkStyle = {
  textDecoration: "none",
  color: "#1f2933",
  fontSize: "16px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const iconStyle = {
  color: "#1abc9c",
  fontWeight: 700,
};

const downloadBtn = {
  display: "inline-block",
  padding: "10px 18px",
  backgroundColor: "#0a3d62",
  color: "#ffffff",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "14px",
};

export default Services;
