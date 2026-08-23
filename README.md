# 👁️ ResumeLens AI

> **Autonomous Candidate Intelligence & Semantic Resume Evaluation Engine**

![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-339933?style=flat-square&logo=node.js)
![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%20%7C%20Tailwind-61DAFB?style=flat-square&logo=react)
![Gemini AI](https://img.shields.io/badge/AI-Google%20Gemini%201.5%20Flash-4285F4?style=flat-square&logo=google)
![SQLite](https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-purple?style=flat-square)

Repository: [https://github.com/NitinReddy99/ResumeLens-AI](https://github.com/NitinReddy99/ResumeLens-AI)

---

## 📌 Executive Overview

**ResumeLens AI** is a modern candidate screening and talent acquisition intelligence platform designed to eliminate resume parsing friction and deliver multi-dimensional candidate evaluation.

Built with a bespoke obsidian glassmorphism aesthetic (`#090D16`), interactive radar visualizers, and a zero-friction dual LLM architecture, **ResumeLens AI** parses PDF and TXT resumes, extracts structured candidate vectors (skills, contact info, years of experience, academic credentials), and computes 1–10 match fit scores with detailed narrative justification.

---

## 🌟 Standout Features & Highlights

- **Multi-Vector 1.0–10.0 Match Fit Engine**: Calculates overall candidate match rating alongside sub-vector breakdowns for Technical Skills, Experience Fit, Academic Level, and Domain Relevance.
- **Visual Competency Radar**: Interactive multi-axis spider charts visualizing candidate strengths across key engineering vectors.
- **Candidate Battle Arena**: Side-by-side head-to-head comparison matrix comparing top shortlisted applicants across missing requirements, matched skills, and fit metrics.
- **Candidate-Specific AI Question Generator**: Synthesizes tailored technical interview questions with explicit rationale to probe identified candidate skill gaps (with 1-Click Copy).
- **Raw Document Lens**: Interactive split-view inspector allowing evaluators to view raw parsed candidate resume text side-by-side with AI annotations.
- **Dual LLM Architecture**: Operates live with Google Gemini 1.5 Flash API or seamlessly falls back to a high-precision local semantic evaluator when offline!
- **1-Click Evaluation Seed**: Instant pre-population of realistic sample candidates and job descriptions for immediate testing.

---

## 🏗️ System Architecture

```mermaid
graph TD
    User[Recruiter / Evaluator] -->|Drag & Drop Resumes PDF/TXT| Frontend[React + Vite + Tailwind Glass UI]
    Frontend -->|POST /api/resumes/upload| Backend[Node.js + Express API Engine]
    Backend -->|Parse Binary Stream| PDFParser[pdf-parse Extraction Service]
    PDFParser -->|Structured JSON Extraction| CandidateDB[(SQLite Database Repository)]
    
    Frontend -->|POST /api/screen| LLMService[LLM Dispatcher]
    LLMService -->|Option A: Live API Key| GeminiAPI[Google Gemini 1.5 Flash API]
    LLMService -->|Option B: Offline Fallback| SemanticEngine[Local High-Precision Evaluator]
    
    GeminiAPI -->|Structured JSON Response| ScreeningDB[(Screenings Repository)]
    SemanticEngine -->|Structured JSON Response| ScreeningDB
    ScreeningDB -->|Render Radar Charts & Match Gauges| Frontend
```

---

## 🧠 Deterministic LLM Prompt Engineering

ResumeLens AI enforces strict JSON schema generation from Google Gemini 1.5 Flash:

```text
You are an expert AI Technical Recruiter and Talent Acquisition Specialist.
Your task is to evaluate a candidate's resume against a given Job Description (JD) and provide a fair, rigorous, multi-dimensional assessment.

You MUST respond strictly with a valid JSON object following this exact JSON structure:
{
  "overallScore": number (1.0 to 10.0 scale, e.g. 8.5),
  "fitLevel": string ("Strong Fit" | "Moderate Fit" | "Potential Fit" | "Low Fit"),
  "scoreBreakdown": {
    "technicalSkillsScore": number (1 to 10),
    "experienceScore": number (1 to 10),
    "educationScore": number (1 to 10),
    "domainRelevanceScore": number (1 to 10)
  },
  "matchedSkills": [string],
  "missingRequiredSkills": [string],
  "bonusSkills": [string],
  "keyStrengths": [string],
  "skillGaps": [string],
  "justification": string (2-3 detailed paragraphs explaining candidate fit),
  "recommendedInterviewQuestions": [
    {
      "question": string,
      "focusArea": string,
      "rationale": string
    }
  ]
}
```

---

## 📁 Repository Structure

```
ResumeLens-AI/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js (SQLite file database manager)
│   │   │   └── gemini.js
│   │   ├── controllers/
│   │   │   ├── resumeController.js
│   │   │   ├── jdController.js
│   │   │   ├── screeningController.js
│   │   │   └── seedController.js
│   │   ├── services/
│   │   │   ├── pdfParser.js
│   │   │   └── llmService.js
│   │   ├── routes/
│   │   │   └── api.js
│   │   └── server.js
│   ├── uploads/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── JobDescriptionSelector.jsx
│   │   │   ├── ResumeUploader.jsx
│   │   │   ├── CandidateTable.jsx
│   │   │   ├── CandidateDetailModal.jsx
│   │   │   ├── CandidateComparison.jsx
│   │   │   └── AnalyticsSummary.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── sample_data/
├── DEMO_VIDEO_SCRIPT.md
├── README.md
└── package.json
```

---

## ⚡ Quickstart Setup

### Step 1: Install Dependencies
```bash
npm run install:all
```

### Step 2: Launch Backend API Server
```bash
npm run start:backend
```
*Backend service runs on `http://localhost:5000`*

### Step 3: Launch Frontend Application
In a second terminal window:
```bash
npm run start:frontend
```
*Frontend application launches at `http://localhost:5173`*

### Step 4: 1-Click Evaluation Demo
1. Open `http://localhost:5173`.
2. Click **"1-Click Demo Seed"** in the top navigation bar.
3. Inspect candidate fit scores, click **"AI Lens"** to view radar diagrams and copy interview questions, or click **"Battle Arena"** for head-to-head comparison!

---

## 📊 Evaluation Focus Mapping

| Criteria | Technical Implementation |
|---|---|
| **Data Extraction** | `pdf-parse` binary extractor & regex entity normalizer for skills, contact info, experience yrs, and education level |
| **LLM Prompt Quality** | Deterministic JSON schema prompt with 1–10 match fit scoring, sub-vector metrics, gap analysis, and question synthesis |
| **Output & UI Design** | Bespoke obsidian glassmorphism UI with Recharts radar diagrams, match gauges, candidate battle arena, and raw document lens |
| **Code Structure** | Modular MVC backend architecture, clean React hooks, custom design system, and SQLite repository pattern |

---

*Repository: [NitinReddy99/ResumeLens-AI](https://github.com/NitinReddy99/ResumeLens-AI)*
