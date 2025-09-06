import React from "react";

export default function Pricing() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Pricing</h1>
      <div style={{ marginTop: "20px" }}>
        <h3>Free Plan</h3>
        <p>Basic templates, limited drafts.</p>
      </div>
      <div style={{ marginTop: "20px" }}>
        <h3>Pro Plan</h3>
        <p>₹499/month – Unlimited drafts, AI assistance, secure storage.</p>
      </div>
      <div style={{ marginTop: "20px" }}>
        <h3>Enterprise Plan</h3>
        <p>Custom pricing – For law firms & teams.</p>
      </div>
    </div>
  );
}
