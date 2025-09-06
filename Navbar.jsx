import React from "react";
import { Link } from "react-router-dom";
import { FileText, ShieldCheck, BookOpen } from "lucide-react";

const Navbar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        backgroundColor: "#1a1a1a",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo + App Name */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FileText size={28} color="#4ade80" />
        <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "bold" }}>
          LexiCraft 
        </h2>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", gap: "25px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "white" }}>
          Home
        </Link>
        <Link to="/templates" style={{ textDecoration: "none", color: "white" }}>
          Templates
        </Link>
        <Link to="/editor" style={{ textDecoration: "none", color: "white" }}>
          Draft Maker
        </Link>
        <Link to="/about" style={{ textDecoration: "none", color: "white" }}>
          About
        </Link>
        <Link to="/contact" style={{ textDecoration: "none", color: "white" }}>
          Contact
        </Link>
      </div>

      {/* Security Badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <ShieldCheck size={20} color="#4ade80" />
        <span style={{ fontSize: "14px" }}>Secure & Confidential</span>
      </div>
    </nav>
  );
};

export default Navbar;
