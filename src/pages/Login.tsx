import { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { useNavigate } from "react-router-dom";
 
const googleProvider = new GoogleAuthProvider();
 
export default function Login() {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
 
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/dashboard");
    });
    return unsub;
  }, [navigate]);
 
  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      if (tab === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate("/dashboard");
    } catch (err: any) {
      const code = err?.code || "";
      if (code === "auth/email-already-in-use") setError("Email already in use.");
      else if (code === "auth/weak-password") setError("Password must be at least 6 characters.");
      else if (code === "auth/user-not-found" || code === "auth/wrong-password") setError("Invalid email or password.");
      else setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };
 
  const handleGoogle = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch {
      setError("Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f5f5f0",
      fontFamily: "'DM Sans', sans-serif",
      padding: "16px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
        .fs-input {
          width: 100%; box-sizing: border-box;
          padding: 11px 14px; font-size: 14px;
          border: 1.5px solid #e2e8f0; border-radius: 12px;
          font-family: 'DM Sans', sans-serif; color: #0f172a;
          outline: none; transition: border-color 0.15s, box-shadow 0.15s;
          background: #fff;
        }
        .fs-input:focus { border-color: #16a34a; box-shadow: 0 0 0 3px rgba(22,163,74,0.1); }
        .fs-btn-primary {
          width: 100%; padding: 12px; border: none; border-radius: 12px;
          background: #16a34a; color: #fff; font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 600; cursor: pointer;
          transition: background 0.15s, transform 0.1s;
        }
        .fs-btn-primary:hover:not(:disabled) { background: #15803d; }
        .fs-btn-primary:active { transform: scale(0.98); }
        .fs-btn-primary:disabled { opacity: 0.55; cursor: not-allowed; }
        .fs-btn-google {
          width: 100%; padding: 11px; border: 1.5px solid #e2e8f0;
          border-radius: 12px; background: #fff; font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500; color: #374151; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: background 0.15s;
        }
        .fs-btn-google:hover:not(:disabled) { background: #f8fafc; }
        .fs-btn-google:disabled { opacity: 0.55; cursor: not-allowed; }
        .tab { flex: 1; padding: 8px; font-size: 13px; font-weight: 600;
          font-family: 'DM Sans', sans-serif; border: none; cursor: pointer;
          border-radius: 10px; transition: all 0.15s; background: transparent; color: #94a3b8; }
        .tab.active { background: #fff; color: #16a34a; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
      `}</style>
 
      <div style={{
        width: "100%", maxWidth: 380,
        background: "#fff", borderRadius: 24,
        border: "1.5px solid #e2e8f0",
        padding: 28, boxShadow: "0 8px 32px rgba(0,0,0,0.06)",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, color: "#16a34a", margin: "0 0 2px" }}>
            FinSakhi
          </p>
          <p style={{ fontSize: 13, color: "#94a3b8", margin: 0 }}>Smart money, clear answers</p>
        </div>
 
        {/* Tab toggle */}
        <div style={{
          display: "flex", background: "#f1f5f9",
          borderRadius: 12, padding: 4, marginBottom: 22,
        }}>
          <button className={`tab${tab === "login" ? " active" : ""}`} onClick={() => { setTab("login"); setError(""); }}>
            Log in
          </button>
          <button className={`tab${tab === "signup" ? " active" : ""}`} onClick={() => { setTab("signup"); setError(""); }}>
            Sign up
          </button>
        </div>
 
        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
          <input
            className="fs-input"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
          <input
            className="fs-input"
            type="password"
            placeholder={tab === "signup" ? "Create a password (min 6 chars)" : "Password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </div>
 
        {/* Error */}
        {error && (
          <p style={{ fontSize: 13, color: "#ef4444", textAlign: "center", margin: "0 0 12px" }}>
            {error}
          </p>
        )}
 
        {/* Submit */}
        <button className="fs-btn-primary" onClick={handleSubmit} disabled={loading} style={{ marginBottom: 12 }}>
          {loading ? "Please wait…" : tab === "login" ? "Log in" : "Create account"}
        </button>
 
        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
          <span style={{ fontSize: 12, color: "#94a3b8" }}>or</span>
          <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
        </div>
 
        {/* Google */}
        <button className="fs-btn-google" onClick={handleGoogle} disabled={loading}>
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width={16} height={16} />
          Continue with Google
        </button>
      </div>
    </div>
  );
}