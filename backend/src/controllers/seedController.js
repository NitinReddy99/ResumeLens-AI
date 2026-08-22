const db = require('../config/db');

const SAMPLE_JDS = [
  {
    id: 'jd_sample_fullstack',
    title: 'Senior Full Stack Engineer',
    department: 'Core Engineering',
    description: `We are looking for a Senior Full Stack Engineer to architect and build high-performance web applications.
Responsibilities:
- Build responsive, interactive frontends using React, TypeScript, and modern CSS frameworks.
- Design scalable backend microservices and REST/GraphQL APIs with Node.js/Express and Python.
- Work with relational (PostgreSQL) and NoSQL (MongoDB/Redis) databases.
- Deploy and manage cloud infrastructure using Docker, AWS, and CI/CD pipelines.

Requirements:
- 4+ years of professional full-stack development experience.
- Strong proficiency in React, Node.js, TypeScript, SQL, Docker, and AWS.
- Bachelor's degree in Computer Science or equivalent practical experience.`,
    requiredSkills: ['React', 'TypeScript', 'Node.js', 'Express', 'SQL', 'Docker', 'AWS', 'REST API'],
    minYearsExperience: 4,
    minEducation: "Bachelor's Degree"
  },
  {
    id: 'jd_sample_ai_ml',
    title: 'AI / ML Platform Engineer',
    department: 'Artificial Intelligence',
    description: `Join our AI Innovation team to deploy, fine-tune, and optimize large language models (LLMs) and predictive analytics pipelines.
Responsibilities:
- Integrate Gemini, PyTorch, and LangChain into production applications.
- Build resilient data processing pipelines and RESTful backend microservices.
- Optimize inference speed, vector embeddings, and semantic search indices.

Requirements:
- 3+ years experience with Python, PyTorch, TensorFlow, or LLM APIs.
- Experience with FastAPI/Flask, Docker, Vector Databases, and Cloud AI platforms (GCP/AWS).`,
    requiredSkills: ['Python', 'PyTorch', 'Gemini', 'LLM', 'FastAPI', 'Docker', 'GCP', 'REST API'],
    minYearsExperience: 3,
    minEducation: "Master's Degree"
  }
];

const SAMPLE_RESUMES = [
  {
    id: 'res_sample_alex',
    candidateName: 'Alex Chen',
    email: 'alex.chen.dev@example.com',
    phone: '+1 (555) 234-5678',
    skills: ['React', 'TypeScript', 'Node.js', 'Express', 'SQL', 'PostgreSQL', 'Docker', 'AWS', 'REST API', 'GraphQL', 'Git'],
    estimatedYearsExperience: 6,
    educationLevel: "Bachelor's Degree in Computer Science",
    rawText: `Alex Chen
San Francisco, CA | alex.chen.dev@example.com | +1 (555) 234-5678 | github.com/alexchen-dev

SUMMARY:
Senior Full Stack Engineer with 6 years of experience building scalable enterprise web applications. Specialized in React, TypeScript, Node.js microservices, Docker containerization, and AWS serverless architecture.

WORK EXPERIENCE:
Senior Software Engineer | TechScale Solutions (2022 - Present)
- Led team of 5 engineers building cloud-native SaaS dashboard in React, TypeScript, and Node.js.
- Reduced API response latency by 42% by implementing PostgreSQL query indexing and Redis caching.
- Architected CI/CD pipelines deploying Docker containers to AWS ECS.

Full Stack Engineer | Apex Digital (2018 - 2022)
- Built real-time collaborative workspace using React, Redux, and Express REST APIs.
- Designed relational SQL schema storing millions of user metrics.

EDUCATION:
B.S. in Computer Science | University of California, Berkeley (2018)`
  },
  {
    id: 'res_sample_priya',
    candidateName: 'Priya Sharma',
    email: 'priya.sharma.ai@example.com',
    phone: '+1 (555) 876-5432',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'Gemini', 'LLM', 'FastAPI', 'Docker', 'GCP', 'Machine Learning', 'NLP', 'SQL', 'Git'],
    estimatedYearsExperience: 4,
    educationLevel: "Master's Degree in Artificial Intelligence",
    rawText: `Priya Sharma
New York, NY | priya.sharma.ai@example.com | +1 (555) 876-5432

SUMMARY:
AI Platform Engineer with 4 years of experience delivering LLM solutions, RAG pipelines, and high-throughput Python backend APIs. Skilled in PyTorch, Gemini API, FastAPI, Docker, and GCP.

WORK EXPERIENCE:
AI Research Engineer | NeuralData Labs (2022 - Present)
- Developed automated document parsing pipeline using Gemini LLM and Python FastAPI.
- Optimized vector similarity search indices using FAISS and Dockerized containers deployed on Google Cloud Platform.

Data Scientist & Developer | Cognition Analytics (2020 - 2022)
- Trained custom NLP sentiment classification models using PyTorch achieving 94% accuracy.

EDUCATION:
M.S. in Computer Science (Focus on AI) | Columbia University (2020)`
  },
  {
    id: 'res_sample_sarah',
    candidateName: 'Sarah Jenkins',
    email: 'sarah.j.frontend@example.com',
    phone: '+1 (555) 345-6789',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Jest', 'Figma', 'Git'],
    estimatedYearsExperience: 5,
    educationLevel: "Bachelor's Degree in Interaction Design",
    rawText: `Sarah Jenkins
Austin, TX | sarah.j.frontend@example.com | +1 (555) 345-6789

SUMMARY:
Lead Frontend Developer specializing in React, UI/UX accessibility, Tailwind CSS, and frontend state management.

WORK EXPERIENCE:
Lead Frontend Developer | UI Craft Studios (2021 - Present)
- Crafted responsive web components and visual analytics dashboards for Fortune 500 clients.
- Enforced WCAG 2.1 AAA accessibility standards across React applications.

EDUCATION:
B.S. in Graphic & Web Design | University of Texas at Austin (2019)`
  },
  {
    id: 'res_sample_marcus',
    candidateName: 'Marcus Vance',
    email: 'marcus.vance.junior@example.com',
    phone: '+1 (555) 987-6543',
    skills: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Git', 'SQL'],
    estimatedYearsExperience: 1,
    educationLevel: "Associate Degree in Web Development",
    rawText: `Marcus Vance
Seattle, WA | marcus.vance.junior@example.com | +1 (555) 987-6543

SUMMARY:
Junior Developer with 1 year of internship experience in JavaScript, HTML, CSS, and basic Node.js API development.

EXPERIENCE:
Software Engineering Intern | ByteCode Inc (2023 - 2024)
- Fixed frontend bugs and assisted in writing REST API unit tests.

EDUCATION:
Associate Degree in Software Engineering | Seattle Community College (2023)`
  }
];

exports.seedData = async (req, res) => {
  try {
    // Reset or ensure JDs
    SAMPLE_JDS.forEach(jd => db.saveJobDescription(jd));
    SAMPLE_RESUMES.forEach(r => db.saveResume(r));

    // Run evaluations for all resumes against Full Stack Engineer JD
    const targetJd = SAMPLE_JDS[0];
    const { evaluateCandidate } = require('../services/llmService');

    for (const resume of SAMPLE_RESUMES) {
      const evaluation = await evaluateCandidate(resume, targetJd);
      const screening = {
        id: `scr_${resume.id.replace('res_', '')}`,
        resumeId: resume.id,
        jdId: targetJd.id,
        candidateName: resume.candidateName,
        email: resume.email,
        phone: resume.phone,
        jdTitle: targetJd.title,
        overallScore: evaluation.overallScore,
        fitLevel: evaluation.fitLevel,
        scoreBreakdown: evaluation.scoreBreakdown,
        matchedSkills: evaluation.matchedSkills,
        missingRequiredSkills: evaluation.missingRequiredSkills,
        bonusSkills: evaluation.bonusSkills,
        keyStrengths: evaluation.keyStrengths,
        skillGaps: evaluation.skillGaps,
        justification: evaluation.justification,
        recommendedInterviewQuestions: evaluation.recommendedInterviewQuestions,
        engineUsed: evaluation.engineUsed,
        isShortlisted: evaluation.overallScore >= 7.5,
        statusNotes: ''
      };
      db.saveScreening(screening);
    }

    return res.status(200).json({
      message: 'Sample data seeded successfully!',
      jdsCount: SAMPLE_JDS.length,
      resumesCount: SAMPLE_RESUMES.length,
      screeningsCount: SAMPLE_RESUMES.length
    });
  } catch (err) {
    console.error('Seeding error:', err);
    return res.status(500).json({ error: 'Failed to seed sample data: ' + err.message });
  }
};
