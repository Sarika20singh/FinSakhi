import { useNavigate } from "react-router-dom";
 
const quickActions = [
  {
    path: "credit-score",
    emoji: "📊",
    label: "Credit Score",
    desc: "Get an instant read on your creditworthiness with a plain-language breakdown.",
    accent: "#ede9fe",
    border: "#c4b5fd",
    tag: "Popular",
  },
  {
    path: "emi",
    emoji: "🧮",
    label: "EMI Calculator",
    desc: "Type in your loan amount and see exactly what you'll pay — no surprises.",
    accent: "#dcfce7",
    border: "#86efac",
    tag: null,
  },
  {
    path: "eligibility",
    emoji: "✅",
    label: "Loan Eligibility",
    desc: "Find out if you qualify before you apply — in under 30 seconds.",
    accent: "#dbeafe",
    border: "#93c5fd",
    tag: null,
  },
  {
    path: "fraud",
    emoji: "🛡️",
    label: "Fraud Detection",
    desc: "Paste a loan offer and we'll tell you if something smells off.",
    accent: "#fef9c3",
    border: "#fde047",
    tag: "New",
  },
  {
    path: "assistant",
    emoji: "💬",
    label: "AI Assistant",
    desc: "Ask anything in Hindi, Tamil, Telugu, Kannada, Bengali — or English.",
    accent: "#fce7f3",
    border: "#f9a8d4",
    tag: null,
  },
];
 
const tips = [
  "A credit score above 750 qualifies you for the best interest rates.",
  "Always check the processing fee — it's often hidden in the fine print.",
  "Prepaying even ₹500/month extra can save years off your loan.",
  "Compare at least 3 lenders before signing any loan agreement.",
];
 
export default function DashboardHome() {
  const navigate = useNavigate();
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
 
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", maxWidth: 900 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fade-up 0.5s ease both; }
        .tool-card {
          background: #ffffff;
          border-radius: 20px;
          padding: 20px;
          cursor: pointer;
          border: 1.5px solid transparent;
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
          position: relative;
          overflow: hidden;
        }
        .tool-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 28px rgba(0,0,0,0.07);
        }
        .tag-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          font-size: 10px;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: 100px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
      `}</style>
 
      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 36, animationDelay: "0s" }}>
        <h1 style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: 36,
          color: "#0f172a",
          margin: "0 0 6px",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}>
          Welcome to FinSakhi 👋
        </h1>
        <p style={{ color: "#64748b", fontSize: 15, margin: 0 }}>
          Pick a tool below to get started — all free, no sign-up required.
        </p>
      </div>
 
      {/* Tip strip */}
      <div className="fade-up" style={{
        animationDelay: "0.1s",
        background: "#ecfdf5",
        border: "1px solid #86efac",
        borderRadius: 14,
        padding: "12px 18px",
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        marginBottom: 32,
      }}>
        <span style={{ fontSize: 18, marginTop: 1 }}>💡</span>
        <div>
          <p style={{ fontSize: 11, fontWeight: 600, color: "#16a34a", textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 2px" }}>
            FinTip of the day
          </p>
          <p style={{ fontSize: 14, color: "#166534", margin: 0 }}>{randomTip}</p>
        </div>
      </div>
 
      {/* Tool cards grid */}
      <div className="fade-up" style={{ animationDelay: "0.2s", marginBottom: 8 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>
          Choose a tool
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 14,
        }}>
          {quickActions.map((action, i) => (
            <div
              key={action.path}
              className="tool-card fade-up"
              style={{
                animationDelay: `${0.25 + i * 0.07}s`,
                borderColor: action.border,
              }}
              onClick={() => navigate(action.path)}
            >
              {/* Coloured blob top */}
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: action.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                marginBottom: 14,
              }}>
                {action.emoji}
              </div>
 
              {action.tag && (
                <span className="tag-badge" style={{
                  background: action.tag === "New" ? "#fef9c3" : "#ede9fe",
                  color: action.tag === "New" ? "#854d0e" : "#6d28d9",
                }}>
                  {action.tag}
                </span>
              )}
 
              <h3 style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 18,
                color: "#0f172a",
                margin: "0 0 6px",
              }}>
                {action.label}
              </h3>
              <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 14px", lineHeight: 1.55 }}>
                {action.desc}
              </p>
 
              <span style={{
                fontSize: 13,
                color: "#16a34a",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}>
                Open →
              </span>
            </div>
          ))}
        </div>
      </div>
 
      {/* Footer note */}
      <div className="fade-up" style={{ animationDelay: "0.7s", marginTop: 40, paddingTop: 24, borderTop: "1px solid #e2e8f0" }}>
        <p style={{ fontSize: 12, color: "#94a3b8", margin: 0 }}>
          FinSakhi · Built for India · All calculations are indicative. Consult a financial advisor for decisions.
        </p>
      </div>
    </div>
  );
}