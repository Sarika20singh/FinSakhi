export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            About <span className="text-emerald-600">FinSakhi</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            FinSakhi is an AI-powered financial assistant designed to simplify
            loan decisions, promote financial awareness, and protect users
            from fraudulent financial practices.
          </p>
        </div>

        {/* Mission + Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed">
              To empower individuals with transparent, easy-to-understand
              financial tools that help them make confident and informed
              decisions regarding loans, credit, and financial planning.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Our Vision
            </h2>
            <p className="text-slate-600 leading-relaxed">
              To become a trusted digital financial companion that bridges the
              gap between complex financial systems and everyday users,
              especially in regional and multilingual communities.
            </p>
          </div>
        </div>

        {/* Why FinSakhi */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Why FinSakhi?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: "Simple & Transparent",
                desc: "No confusing jargon. Clear breakdowns for EMIs, interest, and repayment.",
              },
              {
                title: "AI-Powered Guidance",
                desc: "Smart assistance to answer financial questions and guide users.",
              },
              {
                title: "Fraud Awareness",
                desc: "Identify suspicious loan schemes and protect users from scams.",
              },
              {
                title: "Multilingual Access",
                desc: "Designed to be inclusive, supporting multiple Indian languages.",
              },
              {
                title: "User-Centric Design",
                desc: "Built with real user needs in mind, not just numbers.",
              },
              {
                title: "Secure & Private",
                desc: "Authentication and user data handled securely using Firebase.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div className="text-center text-slate-500 text-sm">
          Built with as part of the FinSakhi project to promote
          responsible financial decision-making.
        </div>
      </div>
    </div>
  );
}