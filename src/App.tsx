import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreditScore from "./pages/CreditScore";

// dashboard pages
import EMI from "./pages/EMI";
import Eligibility from "./pages/Eligibility";
import Fraud from "./pages/Fraud";
import Assistant from "./pages/Assistant";

// ✅ ADD THIS
import About from "./pages/About";

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar only for public pages */}
      <Navbar />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />


        {/* Dashboard with sidebar */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="emi" element={<EMI />} />
          <Route path="eligibility" element={<Eligibility />} />
          <Route path="fraud" element={<Fraud />} />
          <Route path="assistant" element={<Assistant />} />
          <Route path="credit-score" element={<CreditScore />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;