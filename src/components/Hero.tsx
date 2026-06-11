export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-yellow-50" />
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-28 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
          ● AI-Powered Financial Assistant
        </span>

        <h1 className="mt-8 text-5xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
          Your Trusted{" "}
          <span className="text-emerald-600">Financial Companion</span>{" "}
          for Smart Loans
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          From EMI planning to fraud detection, get clear, personalised financial
          guidance in your preferred language.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="rounded-xl bg-emerald-600 px-6 py-3 text-white shadow-lg transition hover:bg-emerald-700">
            Get Started
          </button>
          <button className="rounded-xl border border-slate-300 px-6 py-3 text-slate-700 transition hover:bg-slate-100">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
