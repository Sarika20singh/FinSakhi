# 💰 FinSakhi

An AI-powered Financial Literacy and Assistance Platform designed to promote financial inclusion by helping users understand creditworthiness, assess loan eligibility, detect fraudulent financial documents, and receive personalized financial guidance through an intelligent multilingual assistant.

---

## 📌 Overview

FinSakhi empowers users with accessible financial tools by combining Artificial Intelligence, Machine Learning, OCR, NLP, and Firebase-based cloud services into a unified platform.

The platform helps users:

- Understand their credit profile
- Check loan eligibility
- Detect potentially fraudulent financial documents
- Extract information from uploaded documents using OCR
- Interact with an AI-powered financial assistant
- Access multilingual financial guidance through speech and text

---

## ✨ Key Features

### 📊 Credit Score Analysis
- Personalized credit score dashboard
- Risk level classification
- Explanation of factors affecting the score
- Firebase-powered user-specific data retrieval

### 🏦 Loan Eligibility Prediction
- Eligibility assessment based on financial indicators
- Instant prediction results
- User-friendly visual interface

### 🛡 Fraud Detection System
- Machine Learning-based fraud detection
- Document authenticity assessment
- Risk probability analysis

### 📄 OCR Document Processing
- Extracts text from uploaded financial documents
- Enables document analysis and verification
- Supports automated data processing

### 🤖 AI Financial Assistant
- Conversational financial guidance
- User-friendly chatbot interface
- Context-aware responses

### 🌍 Multilingual Support
- Multiple language support
- Speech-to-Text functionality
- Text-to-Speech responses
- Improved accessibility and financial inclusion

### 🔐 Secure Authentication
- Firebase Authentication
- User-specific data access
- Protected Firestore database integration

---

## 🖼 Screenshots

### Home Page

![Home Page](screenshots/home.png)

### Features Overview

![Features](screenshots/home2.png)

### Dashboard View

![home page](screenshots/home3.png)

### Credit Score Dashboard

![Credit Score](screenshots/creditscore.png)

### Loan Eligibility Prediction

![Loan Eligibility](screenshots/loan.png)

### emi Prediction

![EMI calculator](screenshots/emi.png)


### Fraud Detection

![Fraud Detection](screenshots/fraud.png)

### AI Financial Assistant

![AI Assistant](screenshots/ai_assistant.png)
---

## 🏗 System Architecture

```text
User
 │
 ▼
React Frontend
 │
 ├── Firebase Authentication
 ├── Firestore Database
 ├── OCR Processing
 ├── AI Assistant
 ├── Loan Eligibility Module
 └── Credit Score Module
          │
          ▼
    Machine Learning Models
```

## 🛠 Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

### Backend
- Node.js
- Express.js
- Python

### Database & Cloud
- Firebase Authentication
- Firebase Firestore

### Artificial Intelligence & Machine Learning
- Scikit-learn
- OCR
- NLP
- Speech Processing

---

## 📂 Project Structure

```text
FinSakhi
│
├── src/
├── backend/
├── public/
├── screenshots/
├── README.md
├── package.json
└── vite.config.ts
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/FinSakhi.git
cd FinSakhi
```

### Install Dependencies

```bash
npm install
```

### Run Frontend

```bash
npm run dev
```

### Run Backend

```bash
cd backend
npm install
npm start
```

---

## 🔒 Security

Sensitive credentials are excluded from version control using `.gitignore`.

Examples:

- Firebase Admin Service Account Keys
- Environment Variables
- Local Configuration Files

---

## 📚 Research Contribution

FinSakhi combines:

- Financial Literacy Assistance
- Credit Risk Assessment
- Fraud Detection
- OCR-based Document Understanding
- Multilingual Conversational AI

into a single integrated platform aimed at improving financial accessibility and inclusion.

---

## 👩‍💻 Author

**Sarika Kumari**

B.Tech Final Year Project

---

## 📄 License

This project is developed for academic and educational purposes.