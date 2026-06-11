import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

/* Resolve paths safely */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputFile = path.join(__dirname, "../data/processed/credit_risk_cleaned.json");
const outputFile = path.join(__dirname, "../data/processed/credit_scores.json");

/* Load cleaned users */
const users = JSON.parse(fs.readFileSync(inputFile, "utf-8"));

function calculateCreditScore(user) {
  let score = 300;
  const factors = [];

  /* 1️⃣ Payment History */
  if (!user.defaultHistory) {
    score += 200;
    factors.push({ factor: "No default history", impact: +200 });
  } else {
    score -= 150;
    factors.push({ factor: "Past default history", impact: -150 });
  }

  /* 2️⃣ Credit Utilization */
  const utilization = user.loanPercentIncome * 100;
  if (utilization < 30) {
    score += 150;
    factors.push({ factor: "Low credit utilization", impact: +150 });
  } else if (utilization > 70) {
    score -= 120;
    factors.push({ factor: "High credit utilization", impact: -120 });
  }

  /* 3️⃣ Credit History Length */
  if (user.creditHistoryLength >= 5) {
    score += 100;
    factors.push({ factor: "Long credit history", impact: +100 });
  } else {
    score += 40;
    factors.push({ factor: "Short credit history", impact: +40 });
  }

  /* 4️⃣ Income Stability */
  if (user.income > 100000) {
    score += 100;
    factors.push({ factor: "High annual income", impact: +100 });
  } else if (user.income < 30000) {
    score -= 80;
    factors.push({ factor: "Low annual income", impact: -80 });
  }

  /* Clamp score */
  score = Math.max(300, Math.min(score, 900));

  /* Risk level */
  let riskLevel = "Poor";
  if (score >= 750) riskLevel = "Excellent";
  else if (score >= 650) riskLevel = "Good";
  else if (score >= 550) riskLevel = "Fair";

  /* Sort explanation high → low impact */
  factors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  return { score, riskLevel, factors };
}

/* Generate final dataset */
const scoredUsers = users.map((user, index) => {
  const result = calculateCreditScore(user);
  return {
    userId: `user_${index + 1}`,
    ...user,
    creditScore: result.score,
    riskLevel: result.riskLevel,
    explanation: result.factors,
  };
});

/* Save output */
fs.writeFileSync(outputFile, JSON.stringify(scoredUsers, null, 2));

console.log("✅ Credit scoring completed");
console.log("📊 Total users scored:", scoredUsers.length);