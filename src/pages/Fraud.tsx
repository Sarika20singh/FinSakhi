import React, { useState } from "react";

const Fraud = () => {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (f: File) => {
    setFile(f);
  };

  const handleSubmit = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        📄 Smart Fraud & Risk Analyzer
      </h1>

      {/* 🔥 Drag & Drop Box */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
          }
        }}
        style={{
          border: "2px dashed #f0f1ee",
          borderRadius: "16px",
          padding: "40px",
          textAlign: "center",
          background: "#fff",
          maxWidth: "500px",
          margin: "0 auto",
          cursor: "pointer",
        }}
      >
        <p style={{ fontSize: "18px", marginBottom: "10px" }}>
          Drag & Drop your document here
        </p>
        <p style={{ color: "#6b7280" }}>or</p>

        <input
          type="file"
          onChange={(e) =>
            e.target.files && handleFileChange(e.target.files[0])
          }
        />

        {file && (
          <p style={{ marginTop: "10px", color: "#22c55e" }}>
            Selected: {file.name}
          </p>
        )}
      </div>

      {/* Button */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={handleSubmit}
          style={{
            padding: "12px 24px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Analyze Document
        </button>
      </div>

      {loading && (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          🔍 Analyzing...
        </p>
      )}

     {/* RESULT */}
{result && (
  <div
    style={{
      marginTop: "30px",
      padding: "25px",
      borderRadius: "16px",
      background: "#ffffff",
      maxWidth: "700px",
      marginLeft: "auto",
      marginRight: "auto",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    }}
  >
    {/* Title → ONLY ONE RISK */}
    <h2>
      Result:{" "}
      <span
        style={{
          color:
            result.risk === "HIGH"
              ? "#ef4444"
              : result.risk === "MEDIUM"
              ? "#f59e0b"
              : "#22c55e",
          fontWeight: "bold",
        }}
      >
        {result.risk} Risk
      </span>
    </h2>

    {/* Confidence */}
    <p style={{ marginTop: "10px" }}>
      Confidence:{" "}
      <strong>
        {((result.confidence || 0.3) * 100).toFixed(2)}%
      </strong>
    </p>

    {/* Fraud (separate, not confusing) */}
    <p style={{ marginTop: "5px" }}>
      Fraud Detection:{" "}
      <strong>
        {result.prediction === 1
          ? "Fraud 🚨"
          : "Not Fraud ✅"}
      </strong>
    </p>

          {/* Progress Bar */}
          <div
            style={{
              marginTop: "15px",
              height: "10px",
              width: "100%",
              background: "#e5e7eb",
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${
                  (result.probability ||
                    result.confidence ||
                    0) * 100
                }%`,
                background:
                  result.risk === "HIGH"
                    ? "#ef4444"
                    : result.risk === "MEDIUM"
                    ? "#f59e0b"
                    : "#22c55e",
                transition: "width 0.5s ease",
              }}
            />
          </div>

          {/* NLP Summary */}
          <h3 style={{ marginTop: "20px" }}>🧠 Why this result?</h3>
          <p>{result.summary}</p>

          {/* Clauses */}
          {result.flagged_clauses &&
          result.flagged_clauses.length > 0 ? (
            <div style={{ marginTop: "15px" }}>
              <h4>⚠️ Risky Clauses Found:</h4>
              <ul>
                {result.flagged_clauses.map(
                  (c: any, i: number) => (
                    <li key={i} style={{ marginBottom: "12px" }}>
                      <b>{c.sentence}</b>
                      <br />
                      <span style={{ color: "#6b7280" }}>
                        {c.issues.join(", ")}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>
          ) : (
            <p style={{ marginTop: "10px" }}>
              ✅ No risky clauses detected.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Fraud;