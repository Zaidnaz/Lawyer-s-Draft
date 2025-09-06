import React from "react";

export default function About() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "50px",
          padding: "40px",
          backgroundColor: "#f8f9fa",
          borderRadius: "10px",
        }}
      >
        <h1 style={{ fontSize: "36px", marginBottom: "10px", color: "#2c3e50" }}>
          About LexiCraft
        </h1>
        <p style={{ fontSize: "18px", color: "#555" }}>
          LexiCraft is specialized software designed to streamline and
          enhance the legal drafting process for lawyers and legal
          professionals. It combines automation, AI technology, and
          collaboration tools to help create accurate, high-quality legal
          documents efficiently.
        </p>
      </div>

      {/* Features Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "50px",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "10px", color: "#2c3e50" }}>
            Automated Document Creation
          </h3>
          <p style={{ color: "#555" }}>
            Rapid generation of legal drafts using AI-powered templates. Input
            details, and the software produces tailored drafts, saving time.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "10px", color: "#2c3e50" }}>
            AI-Driven Clause Suggestions
          </h3>
          <p style={{ color: "#555" }}>
            Intelligently suggests relevant clauses, legal phrasing, and
            highlights missing or risky provisions for compliance.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "10px", color: "#2c3e50" }}>
            Collaboration & Version Control
          </h3>
          <p style={{ color: "#555" }}>
            Real-time multi-user editing, commenting, and version tracking for
            seamless teamwork and review.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "10px", color: "#2c3e50" }}>
            Proofreading & Styling
          </h3>
          <p style={{ color: "#555" }}>
            AI-powered grammar, style, and legal terminology checks to ensure
            polished, professional drafts.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "10px", color: "#2c3e50" }}>
            Template & Clause Libraries
          </h3>
          <p style={{ color: "#555" }}>
            Access a vast library of standardized and customizable templates
            across business, employment, real estate, family law, and more.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "10px", color: "#2c3e50" }}>
            Secure Cloud Storage
          </h3>
          <p style={{ color: "#555" }}>
            Encrypted cloud-based storage with strict access controls for secure
            and accessible legal data.
          </p>
        </div>
      </div>

      {/* Security Section */}
      <div
        style={{
          textAlign: "center",
          padding: "20px",
          backgroundColor: "#f1f3f5",
          borderRadius: "10px",
        }}
      >
        <h2 style={{ marginBottom: "10px", color: "#2c3e50" }}>Risk Mitigation</h2>
        <p style={{ fontSize: "16px", color: "#444" }}>
          The system proactively scans drafts for errors, inconsistencies, and
          compliance risks, helping lawyers reduce exposure and deliver stronger
          documents.
        </p>
      </div>
    </div>
  );
}
