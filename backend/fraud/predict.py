import joblib
import sys
import json
import pandas as pd

# load model
model = joblib.load("fraud/fraud_model.pkl")

# get input
input_data = json.loads(sys.argv[1])

# create dataframe
columns = model.feature_names_in_

df = pd.DataFrame([input_data["features"]], columns=columns)
# prediction
prediction = model.predict(df)[0]
probability = model.predict_proba(df)[0][1]

# risk logic
if probability > 0.8:
    risk = "HIGH"
elif probability > 0.5:
    risk = "MEDIUM"
else:
    risk = "LOW"

# extract useful values (for explanations)
amount = input_data["features"][-2]
time = input_data["features"][-1]

# reasons (EXPLANATION LAYER)
reasons = []

if amount > 2000:
    reasons.append("Transaction amount is unusually high")

if amount > 5000:
    reasons.append("Very large transaction — high financial exposure")

if time < 1000:
    reasons.append("Transaction occurred at an unusual time")

if probability > 0.7:
    reasons.append("Model detected strong fraud pattern")

if probability > 0.9:
    reasons.append("High confidence fraud prediction")

if len(reasons) == 0:
    reasons.append("No significant risk indicators detected")

# action (WHAT USER SHOULD DO)
if risk == "HIGH":
    action = "Avoid this transaction and verify with your bank immediately"
elif risk == "MEDIUM":
    action = "Proceed with caution and double-check transaction details"
else:
    action = "Transaction appears safe"

# final result
result = {
    "prediction": int(prediction),
    "probability": float(probability),
    "risk": risk,
    "reasons": reasons,
    "action": action
}

print(json.dumps(result))