import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Brand */}
        <h1
          className="text-2xl font-bold text-emerald-600 cursor-pointer"
          onClick={() => navigate("/")}
        >
          FinSakhi
        </h1>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <button
            onClick={() => navigate("/#features")}
            className="hover:text-emerald-600"
          >
            Features
          </button>

          <button
            onClick={() => navigate("/eligibility")}
            className="hover:text-emerald-600"
          >
            Eligibility
          </button>

          <button
            onClick={() => navigate("/about")}
            className="hover:text-emerald-600"
          >
            About
          </button>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate("/login")}
          className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 transition"
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}