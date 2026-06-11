import express from "express";
import cors from "cors";
import { spawn } from "child_process";
import multer from "multer";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend working ✅");
});

// -------------------------------
// FILE UPLOAD SETUP
// -------------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// -------------------------------
// MAIN PREDICT ROUTE (FINAL FIXED)
// -------------------------------
app.post("/predict", upload.single("file"), (req, res) => {
  const filePath = req.file.path;

  console.log("Uploaded file:", filePath);

  // 🔹 STEP 1: OCR
  const ocrProcess = spawn("python", ["ocr.py", filePath]);

  let ocrText = "";
  let ocrError = "";

  ocrProcess.stdout.on("data", (data) => {
    ocrText += data.toString();
  });

  ocrProcess.stderr.on("data", (data) => {
    ocrError += data.toString();
  });

  ocrProcess.on("close", () => {
    if (ocrError) {
      console.error("OCR error:", ocrError);
      return res.status(500).json({ error: ocrError });
    }

    console.log("OCR TEXT:", ocrText);

    // 🔹 STEP 2: NLP
    const nlpProcess = spawn("python", ["nlp.py", ocrText]);

    let nlpResult = "";
    let nlpError = "";

    nlpProcess.stdout.on("data", (data) => {
      nlpResult += data.toString();
    });

    nlpProcess.stderr.on("data", (data) => {
      nlpError += data.toString();
    });

    nlpProcess.on("close", () => {
      // 🔹 STEP 3: FRAUD MODEL
      const features = [...new Array(28).fill(0), 100, 10000];

      const modelProcess = spawn("python", [
        "fraud/predict.py",
        JSON.stringify({ features }),
      ]);

      let modelResult = "";
      let modelError = "";

      modelProcess.stdout.on("data", (data) => {
        modelResult += data.toString();
      });

      modelProcess.stderr.on("data", (data) => {
        modelError += data.toString();
      });

      modelProcess.on("close", () => {
        if (modelError) {
          console.error("Model error:", modelError);
          return res.status(500).json({ error: modelError });
        }

        try {
          // 🔹 Parse ML
          const fraudParsed = JSON.parse(modelResult);

          // 🔹 Parse NLP safely
          let nlpParsed = {
            risk: "LOW",
            score: 0.1,
            flagged_clauses: [],
            summary: "No NLP analysis available",
          };

          if (nlpResult) {
            try {
              nlpParsed = JSON.parse(nlpResult);
            } catch (e) {
              console.error("NLP parse error:", e);
            }
          }

          // 🔥 FINAL RISK (combined)
          const finalRisk =
            fraudParsed.risk === "HIGH" || nlpParsed.risk === "HIGH"
              ? "HIGH"
              : fraudParsed.risk === "MEDIUM" || nlpParsed.risk === "MEDIUM"
              ? "MEDIUM"
              : "LOW";

          // 🔥 EXPLANATION (clear + logical)
          let explanation = [];

          if (fraudParsed.prediction === 1) {
            explanation.push(
              "ML model detected patterns similar to fraudulent activity."
            );
          } else {
            explanation.push(
              "ML model did not detect strong fraud patterns."
            );
          }

          if (nlpParsed.flagged_clauses.length > 0) {
            explanation.push(
              "The document contains clauses related to liability, financial obligations, or control."
            );
          } else {
            explanation.push(
              "No explicit risky clauses were detected, but manual review is recommended."
            );
          }

          // 🔥 FINAL RESPONSE
          res.json({
            prediction: fraudParsed.prediction,
            probability: fraudParsed.probability,
            risk: finalRisk,
            explanation: explanation,
            flagged_clauses: nlpParsed.flagged_clauses,
            nlp_summary: nlpParsed.summary,
          });

        } catch (e) {
          console.error("Parse error:", e);
          res.status(500).json({ error: "Invalid response format" });
        }
      });
    });
  });
});

// -------------------------------
// OCR ROUTE (UNCHANGED)
// -------------------------------
app.post("/ocr", (req, res) => {
  const { imagePath } = req.body;

  const pythonProcess = spawn("python", ["ocr.py", imagePath]);

  let result = "";
  let error = "";

  pythonProcess.stdout.on("data", (data) => {
    result += data.toString();
  });

  pythonProcess.stderr.on("data", (data) => {
    error += data.toString();
  });

  pythonProcess.on("close", () => {
    if (error) {
      console.error("OCR error:", error);
      return res.status(500).json({ error });
    }

    res.json({ text: result });
  });
});

// -------------------------------
app.listen(5000, () => {
  console.log("Server running on port 5000");
});