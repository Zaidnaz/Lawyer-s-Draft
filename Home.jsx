import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      {/* Headline / Hero Section */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "50px",
          padding: "40px",
          backgroundColor: "#f8f9fa",
          borderRadius: "10px",
        }}
      >
        <h1 style={{ fontSize: "36px", marginBottom: "10px", color: "#2c3e50" }}>
          AI-powered Legal Drafting
        </h1>
        <p style={{ fontSize: "18px", color: "#555" }}>
          Smart, fast, and reliable drafting for lawyers and law students.
        </p>
        <div style={{ marginTop: "20px" }}>
          <button
            onClick={() => navigate("/editor")}
            style={{
              padding: "12px 25px",
              marginRight: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Start Drafting
          </button>
          <button
            onClick={() => navigate("/templates")}
            style={{
              padding: "12px 25px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Explore Templates
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section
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
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>AI Drafting</h3>
          <p>Generate professional legal drafts instantly using AI assistance.</p>
        </div>
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Research Tools</h3>
          <p>Access case references and Indian law databases directly.</p>
        </div>
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Template Library</h3>
          <p>Customize legal templates for different case needs.</p>
        </div>
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Secure Storage</h3>
          <p>Your documents are encrypted and safely stored.</p>
        </div>
      </section>

      {/* Who It's For */}
      <section style={{ marginBottom: "50px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Who It's For</h2>
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
            <h4>Law Students</h4>
            <p>Learn drafting the smart way with AI guidance.</p>
          </div>
          <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
            <h4>Lawyers</h4>
            <p>Save time on document preparation and research.</p>
          </div>
          <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
            <h4>Legal Teams</h4>
            <p>Collaborate securely on case documents and contracts.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ marginBottom: "50px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>What Users Say</h2>
        <blockquote style={{ fontStyle: "italic", textAlign: "center" }}>
          "This app saves me hours every week. A must-have for every legal
          professional!" – Advocate Meera
        </blockquote>
      </section>

      {/* Security Statement */}
      <section
        style={{
          textAlign: "center",
          padding: "20px",
          backgroundColor: "#f1f3f5",
          borderRadius: "10px",
        }}
      >
        <h3>Privacy & Security</h3>
        <p>
          All drafts are encrypted and stored securely to ensure client
          confidentiality.
        </p>
      </section>
    </div>
  );
}
