import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
 
const menuItems = [
  {
    label: "Credit Score",
    path: "credit-score",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    desc: "Check your score",
  },
  {
    label: "EMI Calculator",
    path: "emi",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/>
        <path d="M7 15h.01M12 15h.01M17 15h.01"/>
      </svg>
    ),
    desc: "Plan repayments",
  },
  {
    label: "Loan Eligibility",
    path: "eligibility",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4"/><path d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z"/>
      </svg>
    ),
    desc: "Am I eligible?",
  },
  {
    label: "Fraud Detection",
    path: "fraud",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    desc: "Spot loan scams",
  },
  {
    label: "AI Assistant",
    path: "assistant",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
      </svg>
    ),
    desc: "Ask in any language",
  },
];
 
export default function Dashboard() {
  const navigate = useNavigate();
 
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };
 
  return (
    <div className="min-h-screen flex" style={{ background: "#f5f5f0", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
        .nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 12px;
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.15s ease;
          text-decoration: none;
          position: relative;
        }
        .nav-link:hover {
          background: #f1f5f9;
          color: #1e293b;
        }
        .nav-link.active {
          background: #ecfdf5;
          color: #16a34a;
        }
        .nav-link.active .nav-icon {
          color: #16a34a;
        }
        .nav-icon {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: #f8fafc;
          flex-shrink: 0;
          transition: all 0.15s ease;
        }
        .nav-link.active .nav-icon {
          background: #dcfce7;
        }
        .logout-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          border-radius: 12px;
          color: #ef4444;
          font-size: 14px;
          font-weight: 500;
          background: none;
          border: none;
          cursor: pointer;
          width: 100%;
          transition: background 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .logout-btn:hover {
          background: #fef2f2;
        }
      `}</style>
 
      {/* SIDEBAR */}
      <aside style={{
        width: 240,
        background: "#ffffff",
        borderRight: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: "column",
        padding: "28px 16px",
        minHeight: "100vh",
        position: "sticky",
        top: 0,
        height: "100vh",
      }}>
        {/* Logo */}
        <div style={{ paddingLeft: 12, marginBottom: 32 }}>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22, color: "#16a34a", margin: 0, lineHeight: 1 }}>
            FinSakhi
          </p>
          <p style={{ fontSize: 11, color: "#94a3b8", margin: "4px 0 0", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Smart money, clear answers
          </p>
        </div>
 
        {/* Nav label */}
        <p style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", paddingLeft: 12, marginBottom: 8 }}>
          Tools
        </p>
 
        {/* Nav items */}
        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span style={{ lineHeight: 1.2 }}>
                {item.label}
                <br />
                <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 400 }}>{item.desc}</span>
              </span>
            </NavLink>
          ))}
        </nav>
 
        {/* Divider */}
        <div style={{ height: 1, background: "#f1f5f9", margin: "16px 0" }} />
 
        {/* Logout */}
        <button onClick={handleLogout} className="logout-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Sign out
        </button>
      </aside>
 
      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "36px 40px", overflowY: "auto" }}>
        <Outlet />
      </main>
    </div>
  );
}
 