import admin from "firebase-admin";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

/* Resolve paths */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* Load service account key */
const serviceAccount = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, "../firebase/serviceAccountKey.json"),
    "utf-8"
  )
);

/* Initialize Firebase Admin */
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const auth = admin.auth();
const db = admin.firestore();

/* Load credit scored users */
const users = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, "../data/processed/credit_scores.json"),
    "utf-8"
  )
);

async function seedUsers() {
  for (const user of users.slice(0, 200)) { // limit for safety
    const email = `${user.userId}@creditsim.com`;
    const password = "password123";

    try {
      const userRecord = await auth.createUser({
        email,
        password,
      });

      await db.collection("users").doc(userRecord.uid).set({
        email,
        creditScore: user.creditScore,
        riskLevel: user.riskLevel,
        explanation: user.explanation,
        age: user.age,
        income: user.income,
        loanAmount: user.loanAmount,
        creditHistoryLength: user.creditHistoryLength,
      });

      console.log("✅ Created user:", email);
    } catch (err) {
      console.error("❌ Error creating user:", email, err.message);
    }
  }

  console.log("🎉 Firebase seeding completed");
}

seedUsers();