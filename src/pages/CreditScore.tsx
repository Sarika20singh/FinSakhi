import { useEffect, useState } from "react";
import { auth, db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function CreditScore() {
  const [creditScore, setCreditScore] = useState<number>(0);
  const [riskLevel, setRiskLevel] = useState<string>("");
  const [explanation, setExplanation] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) return;

      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          console.log("No user document found");
          return;
        }

        const data = docSnap.data();

        console.log("Firebase Data:", data);

        setCreditScore(data.creditScore || 0);
        setRiskLevel(data.riskLevel || "");
        setExplanation(data.explanation || []);
      } catch (error) {
        console.error("Error fetching credit score:", error);
      }
    });

    return () => unsubscribe();
  }, []);

  const getScoreColor = (score: number) => {
    if (score < 580) return "text-red-500";
    if (score < 670) return "text-yellow-500";
    return "text-emerald-600";
  };

  const getRotation = (score: number) => {
    const min = 300;
    const max = 850;

    const clampedScore = Math.max(min, Math.min(score, max));

    const percentage = (clampedScore - min) / (max - min);

    return -90 + percentage * 180;
  };

  return (
    <div className="space-y-10 max-w-5xl">

      {/* CREDIT SCORE */}
      <div className="relative bg-white rounded-3xl shadow-lg p-14 flex flex-col items-center justify-center overflow-hidden">

        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute top-6 left-10 text-6xl opacity-25 rotate-12">💳</div>
          <div className="absolute top-10 left-1/3 text-5xl opacity-20 -rotate-6">💰</div>
          <div className="absolute top-8 right-16 text-6xl opacity-25 rotate-6">💸</div>

          <div className="absolute top-1/2 left-12 text-7xl opacity-15 -rotate-12">💳</div>
          <div className="absolute top-1/3 right-1/4 text-6xl opacity-20 rotate-12">💰</div>
          <div className="absolute top-1/2 right-10 text-5xl opacity-20 -rotate-3">💳</div>

          <div className="absolute bottom-8 left-20 text-6xl opacity-25 rotate-6">💸</div>
          <div className="absolute bottom-10 right-20 text-7xl opacity-20 -rotate-12">💳</div>
          <div className="absolute bottom-6 left-1/3 text-5xl opacity-20 rotate-3">💰</div>

        </div>

        <p className="text-sm text-slate-500 mb-3 z-10">
          Your Credit Score
        </p>

        <div
          className={`text-8xl font-extrabold ${getScoreColor(creditScore)} z-10`}
        >
          {creditScore}
        </div>
      </div>

      {/* RISK LEVEL + GAUGE */}
      <div className="bg-white rounded-3xl shadow-lg p-10">

        <p className="text-lg font-medium text-slate-700 mb-6">
          Risk Level:
          <span className="ml-2 font-bold">
            {riskLevel}
          </span>
        </p>

        <div className="relative w-full flex justify-center items-end h-56">

          <div
            className="absolute bottom-0 w-96 h-48 rounded-t-full"
            style={{
              background:
                "conic-gradient(from 180deg, #16a34a, #facc15, #dc2626)",
              mask:
                "radial-gradient(circle at center bottom, transparent 60%, black 61%)",
              WebkitMask:
                "radial-gradient(circle at center bottom, transparent 60%, black 61%)",
            }}
          />

          <div
            className="absolute bottom-0 w-1 h-32 bg-slate-800 origin-bottom transition-transform duration-500"
            style={{
              transform: `rotate(${getRotation(creditScore)}deg)`,
            }}
          />
        </div>

        <div className="flex justify-between text-sm text-slate-500 mt-4 px-10">
          <span>Low</span>
          <span>High</span>
        </div>
      </div>

      {/* EXPLANATION */}
      <div className="bg-white rounded-3xl shadow-lg p-10">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">
          What’s affecting your score
        </h3>

        <div className="space-y-4">
          {explanation.map((item: any, index: number) => (
            <div
              key={index}
              className="p-5 rounded-xl bg-slate-50 border"
            >
              <p className="font-semibold text-slate-800">
                {item.factor}
              </p>

              <p className="text-sm text-slate-600 mt-1">
                Impact: {item.impact > 0 ? "+" : ""}
                {item.impact} points
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}