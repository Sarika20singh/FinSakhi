import { useState } from "react";
 
type ResultType = {
  eligible: boolean;
  maxLoan: number;
  emi: number;
  rating: "Excellent" | "Good" | "Fair" | "Poor";
  ratingColor: string;
  tips: string[];
} | null;
 
const fields = [
  {
    id: "income",
    label: "Monthly Income",
    placeholder: "e.g. 50000",
    prefix: "₹",
    hint: "Your take-home salary after taxes",
    type: "number",
  },
  {
    id: "expenses",
    label: "Monthly Expenses",
    placeholder: "e.g. 20000",
    prefix: "₹",
    hint: "Rent, utilities, groceries, etc.",
    type: "number",
  },
  {
    id: "existingEmi",
    label: "Existing EMIs (if any)",
    placeholder: "e.g. 5000",
    prefix: "₹",
    hint: "Total of all current loan repayments",
    type: "number",
  },
  {
    id: "creditScore",
    label: "Credit Score",
    placeholder: "300 – 900",
    prefix: null,
    hint: "Check your score from CIBIL or Experian",
    type: "number",
  },
  {
    id: "loanAmount",
    label: "Loan Amount Needed",
    placeholder: "e.g. 500000",
    prefix: "₹",
    hint: "How much do you want to borrow?",
    type: "number",
  },
  {
    id: "tenure",
    label: "Repayment Tenure",
    placeholder: "in months, e.g. 36",
    prefix: null,
    hint: "How many months to repay?",
    type: "number",
  },
];
 
function computeResult(values: Record<string, string>): ResultType {
  const income = parseFloat(values.income) || 0;
  const expenses = parseFloat(values.expenses) || 0;
  const existingEmi = parseFloat(values.existingEmi) || 0;
  const creditScore = parseFloat(values.creditScore) || 0;
  const loanAmount = parseFloat(values.loanAmount) || 0;
  const tenure = parseFloat(values.tenure) || 12;
 
  const disposable = income - expenses - existingEmi;
  const maxEmiAllowed = disposable * 0.5;
 
  const rate = creditScore >= 750 ? 8.5 : creditScore >= 700 ? 10.5 : creditScore >= 650 ? 13 : 16;
  const monthlyRate = rate / 12 / 100;
  const emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure) / (Math.pow(1 + monthlyRate, tenure) - 1);
  const maxLoan = Math.round((maxEmiAllowed * (Math.pow(1 + monthlyRate, tenure) - 1)) / (monthlyRate * Math.pow(1 + monthlyRate, tenure)));
 
  const eligible = emi <= maxEmiAllowed && creditScore >= 650 && disposable > 0;
 
  let rating: ResultType extends null ? never : NonNullable<ResultType>["rating"] = "Poor";
  let ratingColor = "#ef4444";
  if (creditScore >= 750 && disposable > loanAmount * 0.3) { rating = "Excellent"; ratingColor = "#16a34a"; }
  else if (creditScore >= 700 && eligible) { rating = "Good"; ratingColor = "#0ea5e9"; }
  else if (eligible) { rating = "Fair"; ratingColor = "#f59e0b"; }
 
  const tips: string[] = [];
  if (creditScore < 700) tips.push("Improve your credit score by paying bills on time for 3–6 months.");
  if (existingEmi / income > 0.4) tips.push("Your existing EMIs are high — try closing one loan before applying.");
  if (emi > maxEmiAllowed) tips.push(`Reduce your loan amount to ₹${maxLoan.toLocaleString("en-IN")} or extend the tenure.`);
  if (expenses / income > 0.6) tips.push("Lower monthly expenses will improve your eligible loan amount significantly.");
  if (tips.length === 0) tips.push("You're in a strong position — compare lenders for the best interest rate.");
 
  return { eligible, maxLoan, emi: Math.round(emi), rating, ratingColor, tips };
}
 
export default function LoanEligibility() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ResultType>(null);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
 
  const handleChange = (id: string, val: string) => {
    setValues((prev) => ({ ...prev, [id]: val }));
    setResult(null);
  };
 
  const handleCheck = () => {
    setLoading(true);
    setTimeout(() => {
      setResult(computeResult(values));
      setLoading(false);
    }, 900);
  };
 
  const allFilled = fields.every((f) => values[f.id] && values[f.id].trim() !== "");
 
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", maxWidth: 820 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
        @keyframes fade-up { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes result-in { from{opacity:0;transform:scale(0.96) translateY(12px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes bar-fill { from{width:0%} to{width:var(--bar-w)} }
        .fade-up { animation: fade-up 0.5s ease both; }
        .result-in { animation: result-in 0.45s cubic-bezier(.22,.68,0,1.2) both; }
        .field-row {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .field-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #64748b;
        }
        .input-wrap {
          display: flex;
          align-items: center;
          background: #fff;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          overflow: hidden;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input-wrap.focused {
          border-color: #16a34a;
          box-shadow: 0 0 0 3px rgba(22,163,74,0.1);
        }
        .input-prefix {
          padding: 0 12px;
          font-size: 15px;
          font-weight: 600;
          color: #94a3b8;
          background: #f8fafc;
          border-right: 1.5px solid #e2e8f0;
          height: 48px;
          display: flex;
          align-items: center;
        }
        .field-input {
          flex: 1;
          height: 48px;
          border: none;
          outline: none;
          padding: 0 14px;
          font-size: 15px;
          color: #0f172a;
          font-family: 'DM Sans', sans-serif;
          background: transparent;
        }
        .field-hint {
          font-size: 12px;
          color: #94a3b8;
        }
        .check-btn {
          width: 100%;
          padding: 15px;
          border-radius: 14px;
          background: #16a34a;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .check-btn:hover:not(:disabled) { background: #15803d; }
        .check-btn:active:not(:disabled) { transform: scale(0.98); }
        .check-btn:disabled { background: #86efac; cursor: not-allowed; }
        .spinner {
          width: 18px; height: 18px;
          border: 2.5px solid rgba(255,255,255,0.35);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        .tip-item {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          padding: 10px 14px;
          background: #f8fafc;
          border-radius: 12px;
          font-size: 13.5px;
          color: #334155;
          line-height: 1.5;
        }
      `}</style>
 
      {/* Page header */}
      <div className="fade-up" style={{ marginBottom: 28, animationDelay: "0s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
          }}></div>
          <div>
            <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: "#0f172a", margin: 0, letterSpacing: "-0.02em" }}>
              Loan Eligibility Check
            </h1>
            <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
              Fill in 6 quick details — we'll tell you if you qualify and how much.
            </p>
          </div>
        </div>
      </div>
 
      <div style={{ display: "grid", gridTemplateColumns: result ? "1fr 1fr" : "1fr", gap: 20, alignItems: "start" }}>
 
        {/* FORM CARD */}
        <div className="fade-up" style={{
          animationDelay: "0.1s",
          background: "#ffffff",
          borderRadius: 20,
          border: "1.5px solid #e2e8f0",
          padding: 28,
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 20 }}>
            {fields.map((field, i) => (
              <div key={field.id} className="field-row fade-up" style={{ animationDelay: `${0.15 + i * 0.06}s` }}>
                <label className="field-label">{field.label}</label>
                <div className={`input-wrap${focused === field.id ? " focused" : ""}`}>
                  {field.prefix && <span className="input-prefix">{field.prefix}</span>}
                  <input
                    className="field-input"
                    type={field.type}
                    placeholder={field.placeholder}
                    value={values[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    onFocus={() => setFocused(field.id)}
                    onBlur={() => setFocused(null)}
                  />
                </div>
                <span className="field-hint">{field.hint}</span>
              </div>
            ))}
          </div>
 
          <button
            className="check-btn"
            onClick={handleCheck}
            disabled={!allFilled || loading}
          >
            {loading ? (
              <><span className="spinner" /> Analysing your profile…</>
            ) : (
              <>Check My Eligibility →</>
            )}
          </button>
        </div>
 
        {/* RESULT CARD */}
        {result && (
          <div className="result-in" style={{
            background: result.eligible ? "#f0fdf4" : "#fff7f7",
            border: `1.5px solid ${result.eligible ? "#86efac" : "#fca5a5"}`,
            borderRadius: 20,
            padding: 28,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}>
            {/* Verdict */}
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>
                {result.eligible ? "🎉" : "😔"}
              </div>
              <h2 style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 26,
                color: result.eligible ? "#166534" : "#991b1b",
                margin: "0 0 4px",
              }}>
                {result.eligible ? "You're Eligible!" : "Not Eligible Right Now"}
              </h2>
              <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                {result.eligible
                  ? "Based on your inputs, you qualify for this loan."
                  : "Here's what you can do to improve your chances."}
              </p>
            </div>
 
            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Max Loan Amount", value: `₹${result.maxLoan.toLocaleString("en-IN")}`, icon: "🏦" },
                { label: "Estimated EMI", value: `₹${result.emi.toLocaleString("en-IN")}/mo`, icon: "📅" },
              ].map((stat) => (
                <div key={stat.label} style={{
                  background: "#fff",
                  border: "1.5px solid #e2e8f0",
                  borderRadius: 14,
                  padding: "14px 16px",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 4 }}>{stat.icon}</div>
                  <p style={{ fontSize: 18, fontWeight: 600, color: "#0f172a", margin: "0 0 2px", fontFamily: "'Instrument Serif', serif" }}>
                    {stat.value}
                  </p>
                  <p style={{ fontSize: 11, color: "#94a3b8", margin: 0, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
 
            {/* Profile rating */}
            <div style={{
              background: "#fff",
              border: "1.5px solid #e2e8f0",
              borderRadius: 14,
              padding: "14px 16px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: "#64748b", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Profile Rating
                </p>
                <span style={{
                  fontSize: 12, fontWeight: 700,
                  color: result.ratingColor,
                  background: result.ratingColor + "18",
                  padding: "3px 10px",
                  borderRadius: 100,
                }}>
                  {result.rating}
                </span>
              </div>
              <div style={{ background: "#f1f5f9", borderRadius: 100, height: 8, overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  borderRadius: 100,
                  background: result.ratingColor,
                  width: result.rating === "Excellent" ? "92%" : result.rating === "Good" ? "72%" : result.rating === "Fair" ? "50%" : "25%",
                  transition: "width 1s cubic-bezier(.22,.68,0,1.2)",
                }} />
              </div>
            </div>
 
            {/* Tips */}
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#64748b", margin: "0 0 10px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                💡 Personalised Tips
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {result.tips.map((tip, i) => (
                  <div key={i} className="tip-item">
                    <span style={{ color: "#16a34a", fontWeight: 700, flexShrink: 0 }}>→</span>
                    {tip}
                  </div>
                ))}
              </div>
            </div>
 
            {/* Retry */}
            <button
              onClick={() => { setResult(null); setValues({}); }}
              style={{
                background: "transparent",
                border: "1.5px solid #e2e8f0",
                borderRadius: 12,
                padding: "10px",
                fontSize: 13,
                color: "#64748b",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
              }}
            >
              ← Check again with different values
            </button>
          </div>
        )}
      </div>
 
      {/* Info strip */}
      {!result && (
        <div className="fade-up" style={{ animationDelay: "0.5s", marginTop: 16, display: "flex", gap: 20, flexWrap: "wrap" }}>
          {[
            { icon: "🔒", text: "We don't store your data" },
            { icon: "⚡", text: "Instant result, no waiting" },
            { icon: "🎯", text: "Personalised tips for your profile" },
          ].map((item) => (
            <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "#64748b" }}>
              <span>{item.icon}</span> {item.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}