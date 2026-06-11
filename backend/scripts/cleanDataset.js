import fs from "fs";
import csv from "csv-parser";
import path from "path";
import { fileURLToPath } from "url";

/**
 * Resolve current file & directory (important for Windows paths)
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * INPUT: raw CSV from Kaggle
 * OUTPUT: cleaned JSON for backend usage
 */
const inputFile = path.join(__dirname, "../data/raw/credit_risk_dataset.csv");
const outputFile = path.join(__dirname, "../data/processed/credit_risk_cleaned.json");

const cleanedData = [];

/**
 * Read CSV → Clean → Convert to JSON
 */
fs.createReadStream(inputFile)
  .pipe(csv())
  .on("data", (row) => {
    // Skip rows with missing critical values
    if (
      !row.person_age ||
      !row.person_income ||
      !row.loan_amnt ||
      !row.cb_person_cred_hist_length
    ) {
      return;
    }

    const user = {
      age: Number(row.person_age),
      income: Number(row.person_income),
      empLength: Number(row.person_emp_length || 0),
      loanAmount: Number(row.loan_amnt),
      interestRate: Number(row.loan_int_rate || 0),
      loanPercentIncome: Number(row.loan_percent_income || 0),
      defaultHistory: row.cb_person_default_on_file === "Y",
      creditHistoryLength: Number(row.cb_person_cred_hist_length),
    };

    cleanedData.push(user);
  })
  .on("end", () => {
    fs.writeFileSync(outputFile, JSON.stringify(cleanedData, null, 2));
    console.log("✅ Dataset cleaned successfully");
    console.log("👤 Users processed:", cleanedData.length);
  })
  .on("error", (err) => {
    console.error("❌ Error while processing CSV:", err.message);
  });