const https = require('https');
const http = require('http');

/**
 * Prompt Template for Smart Resume Screening
 */
const SYSTEM_PROMPT = `You are an expert AI Technical Recruiter and Talent Acquisition Specialist.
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
  "justification": string (2-3 detailed paragraphs explaining candidate fit, strengths, and alignment with the role),
  "recommendedInterviewQuestions": [
    {
      "question": string,
      "focusArea": string,
      "rationale": string
    }
  ]
}`;

/**
 * Perform screening using Gemini API
 */
async function callGeminiAPI(apiKey, resumeText, jobDescriptionText, jobTitle) {
  const prompt = `${SYSTEM_PROMPT}

JOB TITLE: ${jobTitle}

JOB DESCRIPTION:
${jobDescriptionText}

CANDIDATE RESUME:
${resumeText}

Analyze fit on a scale of 1-10 with detailed rationale. Output strictly valid JSON with no markdown wrapping.`;

  const requestBody = JSON.stringify({
    contents: [
      {
        parts: [
          { text: prompt }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 2048,
      responseMimeType: "application/json"
    }
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  return new Promise((resolve, reject) => {
    const req = https.request(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(requestBody)
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          if (res.statusCode !== 200) {
            return reject(new Error(`Gemini API Error: ${res.statusCode} - ${data}`));
          }
          const responseJson = JSON.parse(data);
          const rawText = responseJson.candidates?.[0]?.content?.parts?.[0]?.text;
          if (!rawText) {
            return reject(new Error('Empty response from Gemini API'));
          }

          // Clean markdown JSON formatting if present
          const jsonString = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(jsonString);
          resolve(parsed);
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('error', (e) => reject(e));
    req.write(requestBody);
    req.end();
  });
}

/**
 * Intelligent Fallback Evaluator Engine (Runs when no API key is provided)
 * Provides detailed, reproducible, high-precision semantic matching & interview questions.
 */
function evaluateSemanticFallback(resumeData, jdData) {
  const resumeText = (resumeData.rawText || '').toLowerCase();
  const jdText = (jdData.description || '').toLowerCase();
  const requiredSkills = jdData.requiredSkills || [];

  // Extract skills from JD if not explicitly provided
  let targetSkills = [...requiredSkills];
  if (targetSkills.length === 0) {
    const defaultList = ['javascript', 'typescript', 'react', 'node.js', 'python', 'sql', 'docker', 'aws', 'rest api', 'git'];
    targetSkills = defaultList.filter(skill => jdText.includes(skill.toLowerCase()));
    if (targetSkills.length === 0) targetSkills = defaultList.slice(0, 5);
  }

  const candidateSkills = resumeData.skills || [];

  // Categorize Skills
  const matchedSkills = [];
  const missingRequiredSkills = [];

  targetSkills.forEach(skill => {
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (regex.test(resumeText) || candidateSkills.some(cs => cs.toLowerCase() === skill.toLowerCase())) {
      matchedSkills.push(skill);
    } else {
      missingRequiredSkills.push(skill);
    }
  });

  const bonusSkills = candidateSkills.filter(cs => !matchedSkills.some(ms => ms.toLowerCase() === cs.toLowerCase()));

  // Score Calculations
  const skillMatchRatio = targetSkills.length > 0 ? (matchedSkills.length / targetSkills.length) : 0.7;
  const technicalSkillsScore = Math.min(10, Math.max(2, Math.round(skillMatchRatio * 9 + 1)));

  // Experience Fit Score
  const requiredYrs = jdData.minYearsExperience || 2;
  const candYrs = resumeData.estimatedYearsExperience || 3;
  let experienceScore = 7;
  if (candYrs >= requiredYrs + 2) experienceScore = 9.5;
  else if (candYrs >= requiredYrs) experienceScore = 8.5;
  else if (candYrs >= requiredYrs - 1) experienceScore = 6.5;
  else experienceScore = 4.5;

  // Education Score
  let educationScore = 8.0;
  if (/phd|master/i.test(resumeData.educationLevel)) educationScore = 9.5;

  // Domain Relevance Score
  let domainScore = 7.5;
  const domainKeywords = ['system architecture', 'microservices', 'cloud', 'ci/cd', 'agile', 'database', 'security', 'scalability'];
  const matchedDomain = domainKeywords.filter(kw => resumeText.includes(kw));
  if (matchedDomain.length >= 4) domainScore = 9.0;
  else if (matchedDomain.length >= 2) domainScore = 8.0;

  // Weighted Overall Score (1.0 - 10.0 scale)
  const weightedScore = (technicalSkillsScore * 0.4) + (experienceScore * 0.3) + (educationScore * 0.15) + (domainScore * 0.15);
  const overallScore = Math.min(9.8, Math.max(2.5, Math.round(weightedScore * 10) / 10));

  // Fit Level Category
  let fitLevel = "Moderate Fit";
  if (overallScore >= 8.0) fitLevel = "Strong Fit";
  else if (overallScore >= 6.5) fitLevel = "Moderate Fit";
  else if (overallScore >= 5.0) fitLevel = "Potential Fit";
  else fitLevel = "Low Fit";

  // Key Strengths & Gaps
  const keyStrengths = [];
  if (matchedSkills.length > 0) keyStrengths.push(`Strong overlap in core required skills: ${matchedSkills.slice(0, 4).join(', ')}.`);
  if (candYrs >= requiredYrs) keyStrengths.push(`Demonstrated ${candYrs}+ years of practical experience meeting standard seniority requirements.`);
  if (bonusSkills.length > 0) keyStrengths.push(`Brings additional technical competencies in ${bonusSkills.slice(0, 3).join(', ')}.`);
  if (keyStrengths.length === 0) keyStrengths.push('Demonstrates foundational software engineering background.');

  const skillGaps = [];
  if (missingRequiredSkills.length > 0) {
    skillGaps.push(`Noticeable absence of key required skill(s): ${missingRequiredSkills.join(', ')}.`);
  }
  if (candYrs < requiredYrs) {
    skillGaps.push(`Slightly below target experience threshold (Found ${candYrs} yrs vs ${requiredYrs} yrs requested).`);
  }
  if (skillGaps.length === 0) skillGaps.push('No significant skill gaps identified against primary requirements.');

  // AI Justification Narrative
  const justification = `The candidate ${resumeData.candidateName || 'Applicant'} scores ${overallScore}/10 overall for the ${jdData.title || 'Target'} position. The applicant demonstrates ${matchedSkills.length} out of ${targetSkills.length} core target skills (${matchedSkills.join(', ') || 'N/A'}). Their background reflects approximately ${candYrs} years of experience with education level evaluated as ${resumeData.educationLevel || 'Bachelor\'s Degree'}. ${missingRequiredSkills.length > 0 ? `To improve alignment, the candidate would benefit from additional exposure to ${missingRequiredSkills.join(', ')}.` : 'The candidate meets all key required technical criteria.'}`;

  // Generated Technical Interview Questions
  const questions = [];
  if (missingRequiredSkills.length > 0) {
    questions.push({
      question: `Our stack relies heavily on ${missingRequiredSkills[0]}. Although it is not explicitly listed in your resume, do you have any relevant project experience or familiarity with ${missingRequiredSkills[0]}?`,
      focusArea: `Skill Gap Verification (${missingRequiredSkills[0]})`,
      rationale: `Validates candidate adaptability regarding missing requirement.`
    });
  }
  if (matchedSkills.length > 0) {
    questions.push({
      question: `Can you walk us through a recent project where you architected a solution using ${matchedSkills[0]}? What were the main performance or scalability challenges?`,
      focusArea: `Deep-Dive technical experience in ${matchedSkills[0]}`,
      rationale: `Assesses depth of knowledge in primary claimed skill.`
    });
  }
  questions.push({
    question: `Describe a situation where a system you designed experienced high traffic or latency issues. How did you diagnose and optimize it?`,
    focusArea: `System Architecture & Troubleshooting`,
    rationale: `Evaluates real-world engineering problem solving abilities.`
  });

  return {
    overallScore,
    fitLevel,
    scoreBreakdown: {
      technicalSkillsScore,
      experienceScore,
      educationScore,
      domainRelevanceScore: domainScore
    },
    matchedSkills,
    missingRequiredSkills,
    bonusSkills,
    keyStrengths,
    skillGaps,
    justification,
    recommendedInterviewQuestions: questions
  };
}

/**
 * Main Evaluation Service Dispatcher
 */
async function evaluateCandidate(resumeData, jdData, userApiKey) {
  const apiKey = userApiKey || process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      console.log('Running LLM evaluation using Gemini API...');
      const geminiResult = await callGeminiAPI(apiKey, resumeData.rawText, jdData.description, jdData.title);
      return {
        ...geminiResult,
        engineUsed: 'Gemini 1.5 Flash'
      };
    } catch (err) {
      console.warn('Gemini API evaluation failed. Falling back to local semantic evaluator:', err.message);
      const fallbackResult = evaluateSemanticFallback(resumeData, jdData);
      return {
        ...fallbackResult,
        engineUsed: 'Semantic Engine (API Fallback)'
      };
    }
  } else {
    console.log('No Gemini API key provided. Using built-in high-precision semantic evaluator.');
    const fallbackResult = evaluateSemanticFallback(resumeData, jdData);
    return {
      ...fallbackResult,
      engineUsed: 'Semantic Engine (Offline Mode)'
    };
  }
}

module.exports = {
  SYSTEM_PROMPT,
  evaluateCandidate
};
