import sys
import json
import re

# -------------------------------
# INPUT
# -------------------------------
if len(sys.argv) < 2:
    print(json.dumps({"error": "No input text"}))
    sys.exit(1)

text = sys.argv[1].lower()

# -------------------------------
# SPLIT SENTENCES
# -------------------------------
sentences = re.split(r'(?<=[.!?])\s+', text)

risk_clauses = []

# -------------------------------
# CONTEXT WORDS
# -------------------------------
RESPONSIBILITY = ["responsible", "liable", "bear", "obligation"]
FINANCIAL = ["fee", "penalty", "charge", "deduct", "deposit"]
AUTHORITY = ["reserves the right", "sole discretion", "without notice"]
CONDITIONAL = ["subject to", "provided that", "unless", "if"]

FAIR_TERMS = ["caused by", "due to", "negligence", "misuse"]
UNFAIR_TERMS = ["any", "all", "regardless", "whatsoever"]

# -------------------------------
# ANALYSIS
# -------------------------------
for sentence in sentences:
    s = sentence.strip()

    if len(s) < 5:
        continue

    issues = []

    # 🔴 RESPONSIBILITY ANALYSIS
    if any(word in s for word in RESPONSIBILITY):
        fair = any(word in s for word in FAIR_TERMS)
        unfair = any(word in s for word in UNFAIR_TERMS)

        if unfair and not fair:
            issues.append("Broad or potentially unfair responsibility clause")
        elif not fair:
            issues.append("Responsibility clause (needs review)")

    # 🔴 FINANCIAL
    if any(word in s for word in FINANCIAL):
        if "deduct" in s or "deposit" in s:
            issues.append("Money may be deducted from deposit")
        else:
            issues.append("Financial charges or penalties present")

    # 🔴 AUTHORITY
    if any(word in s for word in AUTHORITY):
        issues.append("One party has strong decision/control power")

    # 🔴 CONDITIONAL
    if any(word in s for word in CONDITIONAL):
        issues.append("Contains conditional or potentially unclear terms")

    # 🔴 STRUCTURE-BASED DETECTION
    if "shall" in s and "responsible" in s:
        if "any" in s:
            issues.append("Unlimited responsibility imposed")

    if "may" in s and ("terminate" in s or "deduct" in s):
        issues.append("One-sided action without guarantee")

    # STORE
    if issues:
        risk_clauses.append({
            "sentence": sentence.strip(),
            "issues": issues
        })

# -------------------------------
# SCORING
# -------------------------------
count = len(risk_clauses)

if count >= 5:
    score = 0.8
elif count >= 3:
    score = 0.6
elif count >= 1:
    score = 0.4
else:
    score = 0.1

# -------------------------------
# RISK LEVEL
# -------------------------------
if score > 0.7:
    risk = "HIGH"
elif score > 0.4:
    risk = "MEDIUM"
else:
    risk = "LOW"

# -------------------------------
# SUMMARY
# -------------------------------
if risk_clauses:
    summary = "The document contains clauses involving responsibility, financial impact, or control that may require attention."
else:
    summary = "No explicit risky clauses detected, but manual review is recommended."

# -------------------------------
# OUTPUT
# -------------------------------
result = {
    "risk": risk,
    "score": score,
    "flagged_clauses": risk_clauses,
    "summary": summary,
    "total_sentences": len(sentences),
    "flagged_count": len(risk_clauses)
}

print(json.dumps(result))