import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function DraftEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [proofreading, setProofreading] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch draft if editing existing one
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/drafts/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setTitle(data.data.title);
            setContent(data.data.content);
          }
        })
        .catch((err) => console.error("Error loading draft:", err));
    }
  }, [id]);

  // ✅ Save draft
  const handleSave = () => {
    const method = id ? "PUT" : "POST";
    const url = id
      ? `http://localhost:5000/api/drafts/${id}`
      : "http://localhost:5000/api/drafts";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        content,
        date: new Date().toISOString(),
      }),
    })
      .then((res) => res.json())
      .then(() => navigate("/drafts"))
      .catch((err) => console.error("Error saving draft:", err));
  };

  // ✅ AI: Generate draft automatically from title
  const handleGenerate = () => {
    setLoading(true);
    fetch("http://localhost:5000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: `Write a legal draft titled: ${title}` }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setContent(data.data || "");
        }
      })
      .catch((err) => console.error("Error generating draft:", err))
      .finally(() => setLoading(false));
  };

  // ✅ AI: Proofreading check
  const handleProofread = () => {
    fetch("http://localhost:5000/api/proofread", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    })
      .then((res) => res.json())
      .then((data) => setProofreading(data.issues || []))
      .catch((err) => console.error("Error proofreading:", err));
  };

  // ✅ AI: Suggest clauses
  const handleSuggestClauses = () => {
    fetch("http://localhost:5000/api/suggest-clauses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    })
      .then((res) => res.json())
      .then((data) => setSuggestions(data.suggestions || []))
      .catch((err) => console.error("Error suggesting clauses:", err));
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        {id ? "Edit Draft" : "New Draft"}
      </h2>

      {/* Title Input */}
      <input
        type="text"
        placeholder="Enter draft title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />

      {/* Editor */}
      <textarea
        placeholder="Write or generate your legal draft here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="15"
        style={{
          width: "100%",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          resize: "vertical",
        }}
      />

      {/* Action Buttons */}
      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        <button
          onClick={handleSave}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Save Draft
        </button>
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {loading ? "Generating..." : "Auto Generate"}
        </button>
        <button
          onClick={handleProofread}
          style={{
            padding: "10px 20px",
            backgroundColor: "#ffc107",
            color: "black",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Proofread
        </button>
        <button
          onClick={handleSuggestClauses}
          style={{
            padding: "10px 20px",
            backgroundColor: "#17a2b8",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Suggest Clauses
        </button>
      </div>

      {/* Proofreading Results */}
      {proofreading.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Proofreading Suggestions</h3>
          <ul>
            {proofreading.map((issue, index) => (
              <li key={index}>{issue}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Clause Suggestions */}
      {suggestions.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Suggested Clauses</h3>
          <ul>
            {suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
