# 🤖 Smart Resume Screener AI

> **An Enterprise-Grade, LLM-Powered Multi-Criteria Resume Parsing & Candidate Screening Platform**

![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-339933?style=flat-square&logo=node.js)
![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%20%7C%20Tailwind-61DAFB?style=flat-square&logo=react)
![Gemini AI](https://img.shields.io/badge/AI-Google%20Gemini%201.5%20Flash-4285F4?style=flat-square&logo=google)
![SQLite](https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square&logo=sqlite)

---

## 📌 Executive Summary

The **Smart Resume Screener** is an intelligent candidate evaluation platform designed to automate talent acquisition workflows. It parses PDF and text resumes, extracts structured candidate profiles (skills, work experience, education level), and performs semantic multi-criteria matching against job descriptions using Google's **Gemini LLM**.

### 🌟 Highlights & Standout Features
- **Multi-Criteria 1–10 Fit Scoring**: Rates candidates on an overall 1.0–10.0 scale, accompanied by sub-scores for Technical Skills, Experience Fit, Education Alignment, and Domain Relevance.
- **Drag-and-Drop Resume Ingestion**: Automated entity extraction for PDF and TXT documents (`pdf-parse`).
- **Visual Competency Radar Charts**: Interactive radar diagrams powered by Recharts visualizing multi-dimensional fit.
- **Matched vs Missing Skill Matrix**: Color-coded chips highlighting matched required skills, missing qualifications, and bonus competencies.
- **Tailored AI Interview Question Generator**: Automatically synthesizes candidate-specific technical interview questions to probe identified skill gaps.
- **Side-by-Side Candidate Compare Mode**: Head-to-head comparison of top shortlisted applicants.
- **1-Click Demo Seed**: Instant 1-second pre-population of realistic sample candidates and job descriptions for evaluator testing.
- **Zero-Friction Dual LLM Architecture**: Runs live with a Gemini API Key OR seamlessly falls back to a high-precision local semantic evaluator when offline!

---

## 🏗️ System Architecture

```mermaid
graph TD
    User[Recruiter / Evaluator] -->|Drag & Drop PDF/TXT| Frontend[React + Vite + Tailwind Dashboard]
    Frontend -->|POST /api/resumes/upload| Backend[Node.js + Express API]
    Backend -->|Parse Binary PDF| PDFParser[pdf-parse Engine]
    PDFParser -->|Extract Structured JSON| CandidateDB[(SQLite Database)]
    
    Frontend -->|POST /api/screen| LLMService[LLM Service Dispatcher]
    LLMService -->|Option A: Live API| GeminiAPI[Google Gemini 1.5 Flash API]
    LLMService -->|Option B: Offline Fallback| SemanticEngine[High-Precision Semantic Evaluator]
    
    GeminiAPI -->|Structured JSON Response| ScreeningDB[(Screenings Repository)]
    SemanticEngine -->|Structured JSON Response| ScreeningDB
    ScreeningDB -->|Render Matrix & Radar Charts| Frontend
```

---

## 🧠 LLM Prompt Engineering & Guidance

The application leverages deterministic prompt engineering with strict JSON output validation.

### System Prompt Template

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

### Prompt Execution Flow
1. **Context Contextualization**: The target Job Title, required skill stack, minimum experience threshold, and complete JD text are injected alongside the extracted candidate resume body.
2. **Multi-Axis Evaluation**: LLM evaluates technical alignment, years of experience, and academic background.
3. **Question Synthesis**: For identified skill gaps, the LLM constructs targeted technical interview questions to guide interviewers.

---

## 📁 Project Directory Structure

```
smart-resume-screener/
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
│   ├── job_descriptions/
│   └── resumes/
├── DEMO_VIDEO_SCRIPT.md
├── README.md
└── package.json
```

---

## ⚡ Quickstart Guide (VS Code Terminal)

### Step 1: Install Dependencies
Open your terminal in VS Code at the project root and run:
```bash
npm run install:all
```

### Step 2: Start Backend Server
```bash
npm run start:backend
```
*Backend server starts at `http://localhost:5000`*

### Step 3: Start Frontend Dashboard
In a second terminal window, run:
```bash
npm run start:frontend
```
*Frontend application launches at `http://localhost:5173`*

### Step 4: 1-Click Evaluation Demo
1. Open `http://localhost:5173` in your browser.
2. Click the **"1-Click Demo Seed"** button in the top right navbar.
3. Explore candidate fit scores, click **"AI Report"** to view radar breakdown and generated interview questions, or click **"Compare"** for side-by-side evaluation!

---

## 📤 How to Push to GitHub

To push this complete platform to your GitHub account:

```bash
git add .
git commit -m "feat: complete Smart Resume Screener AI platform with Gemini LLM, React dashboard, and SQLite backend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smart-resume-screener.git
git push -u origin main
```

---

## 📊 Evaluation Focus Mapping

| Evaluation Criteria | Implementation Detail |
|---|---|
| **Data Extraction** | `pdf-parse` + regex entity extractor parses Skills, Contact Info, Experience Yrs, Education Level |
| **LLM Prompt Quality** | Structured JSON schema prompt with 1-10 match rating, sub-scores, strengths/gaps, and interview Qs |
| **Output Clarity** | Glassmorphism dashboard with radar charts, score badges, skill chips, and candidate battle view |
| **Code Quality & Structure** | Modular MVC backend architecture, React components, clean API service layer |

---
*Created for Company Technical Evaluation • Smart Resume Screener Platform*
