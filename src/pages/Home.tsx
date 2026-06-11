import React, { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="6" width="22" height="16" rx="3" stroke="#166534" strokeWidth="1.8" fill="#dcfce7"/>
        <path d="M3 11h22" stroke="#166534" strokeWidth="1.8"/>
        <circle cx="9" cy="17" r="2" fill="#16a34a"/>
        <rect x="13" y="15.5" width="8" height="2" rx="1" fill="#bbf7d0"/>
      </svg>
    ),
    tag: "EMI calculator",
    title: "Know your\nmonthly burden",
    desc: "Type in your loan amount and see exactly what you'll pay — no surprises, ever.",
    accent: "#dcfce7",
    border: "#86efac",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke="#166534" strokeWidth="1.8" fill="#dcfce7"/>
        <path d="M9 14l3.5 3.5 6.5-7" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tag: "Fraud detection",
    title: "Sniff out\nbad loan offers",
    desc: "Our model has seen thousands of scams. It spots red flags before you sign anything.",
    accent: "#fef9c3",
    border: "#fde047",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 20 Q14 6 23 20" stroke="#166534" strokeWidth="1.8" fill="#dcfce7" strokeLinecap="round"/>
        <circle cx="14" cy="15" r="4" fill="#16a34a"/>
        <rect x="12" y="19" width="4" height="5" rx="1" fill="#166534"/>
      </svg>
    ),
    tag: "Credit score",
    title: "Are you\nloan-ready?",
    desc: "Get an instant read on your credit eligibility with a plain-language breakdown.",
    accent: "#ede9fe",
    border: "#a78bfa",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="8" width="14" height="12" rx="3" fill="#dcfce7" stroke="#166534" strokeWidth="1.8"/>
        <rect x="10" y="12" width="14" height="12" rx="3" fill="#bbf7d0" stroke="#166534" strokeWidth="1.8"/>
        <circle cx="11" cy="14" r="1.5" fill="#16a34a"/>
        <circle cx="15" cy="14" r="1.5" fill="#16a34a"/>
        <circle cx="19" cy="14" r="1.5" fill="#16a34a"/>
      </svg>
    ),
    tag: "AI chatbot",
    title: "Ask in your\nown language",
    desc: "Hindi, Tamil, Telugu, Kannada, Bengali — our assistant speaks your tongue.",
    accent: "#fce7f3",
    border: "#f9a8d4",
  },
];

const stats = [
  { value: "98%", label: "Fraud catch rate" },
  { value: "5 langs", label: "Supported" },
  { value: "< 2s", label: "AI response time" },
];

const floatingPills = [
  { text: "Loan safe?", top: "14%", left: "62%", delay: "0s" },
  { text: "₹ EMI = ₹4,200", top: "28%", left: "74%", delay: "0.4s" },
  { text: "Score: 742", top: "44%", left: "67%", delay: "0.8s" },
  { text: "Fraud flagged!", top: "58%", left: "75%", delay: "1.2s" },
];

export default function HomePage() {
  const [typed, setTyped] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);
  const phrases = ["Calculate my EMI", "Is this loan safe?", "Check credit score", "मेरा EMI क्या होगा?"];
  const phraseRef = useRef(0);
  const charRef = useRef(0);
  const dirRef = useRef<"typing" | "deleting">("typing");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const tick = () => {
      const phrase = phrases[phraseRef.current];
      if (dirRef.current === "typing") {
        charRef.current++;
        setTyped(phrase.slice(0, charRef.current));
        if (charRef.current === phrase.length) {
          dirRef.current = "deleting";
          timerRef.current = setTimeout(tick, 1800);
          return;
        }
      } else {
        charRef.current--;
        setTyped(phrase.slice(0, charRef.current));
        if (charRef.current === 0) {
          dirRef.current = "typing";
          phraseRef.current = (phraseRef.current + 1) % phrases.length;
        }
      }
      timerRef.current = setTimeout(tick, dirRef.current === "typing" ? 70 : 40);
    };
    timerRef.current = setTimeout(tick, 500);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(blink);
  }, []);

  return (
    <div className="min-h-screen bg-[#f9fafb] font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600&display=swap');
        .font-display { font-family: 'Instrument Serif', serif; }
        .font-body { font-family: 'DM Sans', sans-serif; }
        @keyframes float-up { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes pill-in { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fade-up { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes wiggle { 0%,100%{transform:rotate(-2deg)} 50%{transform:rotate(2deg)} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:.4} 100%{transform:scale(1.5);opacity:0} }
        .float-pill { animation: float-up 3s ease-in-out infinite; }
        .pill-in { animation: pill-in 0.6s cubic-bezier(.22,.68,0,1.2) both; }
        .fade-up { animation: fade-up 0.7s ease both; }
        .card-hover { transition: transform 0.22s ease, box-shadow 0.22s ease; }
        .card-hover:hover { transform: translateY(-4px) rotate(0.5deg); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
        .wiggle:hover { animation: wiggle 0.4s ease; }
        .squiggle { position:absolute; bottom:-6px; left:0; width:100%; height:6px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='6'%3E%3Cpath d='M0 3 Q5 0 10 3 Q15 6 20 3 Q25 0 30 3 Q35 6 40 3' stroke='%2316a34a' fill='none' strokeWidth='2'/%3E%3C/svg%3E") repeat-x; }
        .dot-grid { background-image: radial-gradient(circle, #d1fae5 1.5px, transparent 1.5px); background-size: 24px 24px; }
        .btn-primary { background:#16a34a; color:#fff; border:none; padding:14px 32px; border-radius:100px; font-family:'DM Sans',sans-serif; font-size:15px; font-weight:600; cursor:pointer; transition:background 0.15s,transform 0.1s; letter-spacing:0.01em; }
        .btn-primary:hover { background:#15803d; }
        .btn-primary:active { transform:scale(0.97); }
        .btn-ghost { background:transparent; color:#166534; border:1.5px solid #86efac; padding:13px 28px; border-radius:100px; font-family:'DM Sans',sans-serif; font-size:15px; font-weight:500; cursor:pointer; transition:background 0.15s; }
        .btn-ghost:hover { background:#dcfce7; }
        .tag-pill { display:inline-block; background:#dcfce7; color:#166534; font-family:'DM Sans',sans-serif; font-size:12px; font-weight:600; padding:4px 12px; border-radius:100px; letter-spacing:0.04em; text-transform:uppercase; }
        .input-fake { background:#fff; border:1.5px solid #d1d5db; border-radius:100px; padding:14px 20px; font-family:'DM Sans',sans-serif; font-size:15px; color:#374151; display:flex; align-items:center; gap:8px; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
        .pulse-dot::after { content:''; position:absolute; top:0; left:0; width:100%; height:100%; border-radius:50%; background:#16a34a; animation: pulse-ring 1.5s ease-out infinite; }
      `}</style>

      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden dot-grid font-body">
        {/* Big decorative circle */}
        <div style={{
          position:"absolute", right:"-120px", top:"-80px",
          width:"520px", height:"520px", borderRadius:"50%",
          background:"#dcfce7", opacity:0.55, zIndex:0
        }}/>
        <div style={{
          position:"absolute", right:"60px", top:"60px",
          width:"320px", height:"320px", borderRadius:"50%",
          border:"1.5px dashed #86efac", zIndex:0
        }}/>

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT */}
            <div style={{animationDelay:"0s"}} className="fade-up">
              <div className="tag-pill mb-6" style={{animationDelay:"0.1s"}}>
                ✦ AI-powered · Made for India
              </div>

              <h1 className="font-display text-[3.6rem] leading-[1.08] text-gray-900 mb-6" style={{letterSpacing:"-0.02em"}}>
                Your money,
                <br/>
                <span className="relative inline-block text-green-700 italic">
                  finally clear.
                  <span className="squiggle"/>
                </span>
              </h1>

              <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md">
                FinSakhi helps you calculate EMIs, catch loan scams, check your credit health,
                and get answers — in the language you think in.
              </p>

              {/* Typewriter input mock */}
              <div className="input-fake mb-8 max-w-sm">
                <span style={{fontSize:"16px"}}>💬</span>
                <span style={{color:"#374151", minWidth:"200px"}}>
                  {typed}
                  <span style={{opacity: cursorVisible ? 1 : 0, color:"#16a34a", fontWeight:700}}>|</span>
                </span>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <button className="btn-primary wiggle">Get started free</button>
                <button className="btn-ghost">How it works</button>
              </div>

              {/* Social proof strip */}
              
            </div>

            {/* RIGHT — floating UI cards */}
            <div className="relative h-[440px] hidden lg:block">
              {/* Main card */}
              <div className="pill-in absolute bg-white rounded-3xl p-5 shadow-lg border border-gray-100"
                style={{top:"10%", left:"0", width:"260px", animationDelay:"0.3s"}}>
                <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-3">EMI breakdown</p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="font-display text-3xl text-gray-900">₹8,240</span>
                  <span className="text-gray-400 text-sm mb-1">/month</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                  <div className="bg-green-500 h-2 rounded-full" style={{width:"62%"}}/>
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Principal</span>
                  <span>Interest 38%</span>
                </div>
              </div>

              {/* Fraud badge */}
              <div className="pill-in absolute bg-white rounded-2xl px-4 py-3 shadow-md border border-red-100 float-pill"
                style={{top:"38%", right:"0", animationDelay:"0.6s"}}>
                <div className="flex items-center gap-2">
                  <div style={{width:8,height:8,borderRadius:"50%",background:"#ef4444",position:"relative"}} className="pulse-dot"/>
                  <span className="text-sm font-semibold text-red-600">Fraud detected</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Interest rate 34% · Suspicious</p>
              </div>

              {/* Credit score ring */}
              <div className="pill-in absolute bg-white rounded-2xl p-4 shadow-md border border-purple-100"
                style={{bottom:"5%", left:"15%", animationDelay:"0.9s"}}>
                <div className="flex items-center gap-3">
                  <div style={{
                    width:52, height:52, borderRadius:"50%",
                    background:"conic-gradient(#8b5cf6 0% 74%, #ede9fe 74% 100%)",
                    display:"flex", alignItems:"center", justifyContent:"center"
                  }}>
                    <div style={{
                      width:40, height:40, borderRadius:"50%",
                      background:"#fff", display:"flex", alignItems:"center",
                      justifyContent:"center", fontSize:13, fontWeight:700, color:"#6d28d9"
                    }}>742</div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Credit score</p>
                    <p className="text-sm font-semibold text-gray-800">Very Good</p>
                    <p className="text-xs text-green-600">↑ 18 pts this month</p>
                  </div>
                </div>
              </div>

              {/* Chat bubble */}
              <div className="pill-in absolute bg-green-600 text-white rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-md"
                style={{top:"8%", right:"10%", maxWidth:180, animationDelay:"1.1s"}}>
                <p className="text-sm leading-snug">मेरा EMI कितना होगा? 🙏</p>
              </div>
              <div className="pill-in absolute bg-white border border-gray-100 rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-md"
                style={{top:"22%", right:"8%", maxWidth:200, animationDelay:"1.3s"}}>
                <p className="text-sm text-gray-700 leading-snug">Your EMI will be <strong>₹8,240/mo</strong> at 8.5% for 5 years.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS TICKER ── */}
      <section className="bg-green-700 py-5 font-body overflow-hidden">
        <div className="flex items-center gap-16 px-8 justify-around flex-wrap">
          {stats.map((s,i) => (
            <div key={i} className="text-center">
              <p className="font-display text-2xl text-white">{s.value}</p>
              <p className="text-green-200 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 max-w-6xl mx-auto px-6 lg:px-12 font-body">
        <div className="mb-16 max-w-xl">
          <span className="tag-pill mb-4 inline-block">What we do</span>
          <h2 className="font-display text-[2.8rem] text-gray-900 leading-tight" style={{letterSpacing:"-0.02em"}}>
            Four tools.<br/>
            <span className="text-green-600 italic">One sathi.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div key={i} className="card-hover rounded-3xl p-6 cursor-pointer"
              style={{background:f.accent, border:`1.5px solid ${f.border}`}}>
              <div className="mb-4">{f.icon}</div>
              <p className="tag-pill mb-3" style={{background:"rgba(255,255,255,0.6)", color:"#166534"}}>{f.tag}</p>
              <h3 className="font-display text-xl text-gray-900 mb-2 leading-snug whitespace-pre-line">{f.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-gray-50 font-body">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Simple as chai</span>
            <h2 className="font-display text-[2.6rem] text-gray-900" style={{letterSpacing:"-0.02em"}}>
              Three steps to clarity
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px bg-green-200" style={{zIndex:0}}/>

            {[
              {num:"01", title:"Pick a tool", body:"Choose from EMI calculator, fraud checker, credit scorer, or just chat.", icon:"🎯"},
              {num:"02", title:"Enter your info", body:"A few numbers or a plain-language question — no jargon required.", icon:"✍️"},
              {num:"03", title:"Get your answer", body:"Instant result with a clear explanation you can actually act on.", icon:"✅"},
            ].map((step, i) => (
              <div key={i} className="relative z-10 bg-white rounded-3xl p-7 border border-gray-100 shadow-sm text-center card-hover">
                <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center mx-auto mb-4 text-xl">
                  {step.icon}
                </div>
                <p className="font-display text-sm text-green-600 mb-2">{step.num}</p>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LANGUAGE STRIP ── */}
      <section className="py-16 font-body">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-6">Speaks your language</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["English","हिन्दी","தமிழ்","తెలుగు","ಕನ್ನಡ","বাংলা"].map((lang,i) => (
              <span key={i} className="px-5 py-2 rounded-full text-sm font-medium border border-green-200 text-green-800 bg-green-50">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 font-body">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="bg-green-700 rounded-3xl p-12 relative overflow-hidden">
            <div style={{
              position:"absolute", top:"-40px", right:"-40px",
              width:"200px", height:"200px", borderRadius:"50%",
              background:"rgba(255,255,255,0.07)"
            }}/>
            <div style={{
              position:"absolute", bottom:"-60px", left:"-30px",
              width:"180px", height:"180px", borderRadius:"50%",
              background:"rgba(255,255,255,0.05)"
            }}/>
            <span className="inline-block bg-green-600 text-green-100 text-xs font-semibold px-4 py-1.5 rounded-full mb-5 tracking-wide uppercase">
              Free · No signup needed
            </span>
            <h2 className="font-display text-[2.4rem] text-white mb-4 leading-tight" style={{letterSpacing:"-0.02em"}}>
              Start making smarter<br/>
              <span className="italic text-green-200">financial decisions</span> today.
            </h2>
            <p className="text-green-200 mb-8 text-base max-w-md mx-auto">
              No banks. No bias. Just honest numbers and clear answers — powered by AI built for India.
            </p>
            <button className="btn-primary" style={{background:"#fff", color:"#166534", fontSize:16}}>
              Try FinSakhi — it's free
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-100 py-8 font-body">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-xl text-green-700">FinSakhi</p>
          <p className="text-gray-400 text-sm">Built with ♥ for India · 2025</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-green-700 transition-colors">Privacy</a>
            <a href="#" className="hover:text-green-700 transition-colors">Terms</a>
            <a href="#" className="hover:text-green-700 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}