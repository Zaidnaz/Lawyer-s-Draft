import React from "react";

export default function Templates() {
  const categories = [
    {
      title: "Business Agreements",
      templates: [
        "Non-Disclosure Agreement (NDA)",
        "Service Agreements",
        "Partnership Agreements",
        "Shareholder Agreements",
        "Franchise Agreements",
        "Consulting Contracts",
      ],
    },
    {
      title: "Employment Documents",
      templates: [
        "Offer Letters",
        "Employment Contracts",
        "Independent Contractor Agreements",
        "Non-Compete Agreements",
        "Severance Agreements",
      ],
    },
    {
      title: "Real Estate Forms",
      templates: [
        "Lease Agreements",
        "Rental Applications",
        "Purchase Agreements",
        "Quitclaim Deeds",
        "Eviction Notices",
      ],
    },
    {
      title: "Family Law Documents",
      templates: [
        "Power of Attorney",
        "Wills",
        "Living Wills",
        "Prenuptial Agreements",
        "Divorce Settlement Agreements",
      ],
    },
    {
      title: "Court Forms",
      templates: [
        "Court Pleadings",
        "Motions",
        "Summons",
        "Subpoenas",
        "Affidavits",
      ],
    },
    {
      title: "Corporate & Compliance",
      templates: [
        "Minutes of Meeting",
        "Corporate Resolutions",
        "By-Laws",
        "Incorporation Documents",
        "Terms of Service",
        "Privacy Policies",
      ],
    },
    {
      title: "Technology & IP",
      templates: [
        "Software License Agreements",
        "Terms of Service",
        "Patent Assignment",
        "IP Transfer Agreements",
      ],
    },
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      {/* Page Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
          padding: "30px",
          backgroundColor: "#f8f9fa",
          borderRadius: "10px",
        }}
      >
        <h1 style={{ fontSize: "36px", marginBottom: "10px", color: "#2c3e50" }}>
          Document Templates
        </h1>
        <p style={{ fontSize: "18px", color: "#555" }}>
          Choose from a variety of ready-to-use legal templates
        </p>
      </div>

      {/* Templates Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {categories.map((category, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ color: "#007bff", marginBottom: "15px" }}>
              {category.title}
            </h2>
            <ul style={{ paddingLeft: "20px", color: "#555" }}>
              {category.templates.map((template, i) => (
                <li key={i} style={{ marginBottom: "8px" }}>
                  {template}
                </li>
              ))}
            </ul>
            <button
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                backgroundColor: "#28a745",
                color: "white",
                cursor: "pointer",
              }}
            >
              Use Template
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
