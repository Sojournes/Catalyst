import React from "react";

export function ResultCard({ result }) {
  if (!result) return null;

  const { category, confidence, reasoning } = result;
  const confidencePercent = Math.round(confidence * 100);

  return (
    <div className="glass-panel result-card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
        }}
      >
        <div>
          <span className="category-badge">{category}</span>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
            Analysis Complete
          </h3>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "var(--success)",
            }}
          >
            {confidencePercent}%
          </div>
          <div style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
            Confidence
          </div>
        </div>
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          lineHeight: "1.6",
          marginTop: "1rem",
        }}
      >
        {reasoning}
      </p>

      <div className="confidence-bar-bg">
        <div
          className="confidence-bar-fill"
          style={{ width: `${confidencePercent}%` }}
        />
      </div>
    </div>
  );
}
