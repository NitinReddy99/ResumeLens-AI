const fs = require('fs');
const pdfParse = require('pdf-parse');

const COMMON_SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'Python', 'FastAPI', 'Django',
  'Java', 'Spring Boot', 'C++', 'C#', '.NET', 'Go', 'Golang', 'Rust', 'PHP', 'Laravel', 'SQL',
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'GraphQL', 'REST API', 'Docker', 'Kubernetes',
  'AWS', 'Azure', 'GCP', 'Google Cloud', 'CI/CD', 'Git', 'GitHub', 'Linux', 'Microservices',
  'Tailwind CSS', 'Redux', 'HTML5', 'CSS3', 'Jest', 'Cypress', 'PyTorch', 'TensorFlow', 'Scikit-learn',
  'OpenAI', 'Gemini', 'LLM', 'LangChain', 'LlamaIndex', 'Machine Learning', 'NLP', 'Data Analysis',
  'System Design', 'Agile', 'Scrum', 'Jira', 'Figma'
];

/**
 * Extract raw text from file path depending on file extension
 */
async function extractRawText(filePath, mimeType) {
  if (filePath.endsWith('.pdf') || mimeType === 'application/pdf') {
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);
    return pdfData.text || '';
  } else {
    // UTF-8 text file (.txt, .md, etc.)
    return fs.readFileSync(filePath, 'utf8');
  }
}

/**
 * Parses raw text to extract structured candidate fields
 */
function parseCandidateStructuredData(rawText, fileName = '') {
  const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  // Candidate Name extraction heuristic
  let candidateName = 'Unknown Candidate';
  if (lines.length > 0) {
    // Clean name from first 3 lines (avoid lines that look like emails or labels)
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i];
      if (
        !line.includes('@') &&
        !line.toLowerCase().includes('resume') &&
        !line.toLowerCase().includes('curriculum') &&
        !line.toLowerCase().includes('page') &&
        !line.includes('http') &&
        line.length > 2 &&
        line.length < 40 &&
        /^[A-Za-z\s\.\-\']+$/.test(line)
      ) {
        candidateName = line.trim();
        break;
      }
    }
  }

  if (candidateName === 'Unknown Candidate' && fileName) {
    // Fallback to title-cased filename
    const baseName = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]/g, ' ');
    candidateName = baseName.replace(/\b\w/g, char => char.toUpperCase());
  }

  // Email Extraction
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : null;

  // Phone Extraction
  const phoneMatch = rawText.match(/(\+\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : null;

  // Extracted Skills matching
  const lowerText = rawText.toLowerCase();
  const detectedSkills = COMMON_SKILLS.filter(skill => {
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    return regex.test(rawText);
  });

  // Estimate Years of Experience
  let estimatedYearsExperience = 0;
  const expMatch = rawText.match(/(\d+)\+?\s*(years|yrs)\s*(of)?\s*(experience|exp)/i);
  if (expMatch) {
    estimatedYearsExperience = parseInt(expMatch[1], 10);
  } else {
    // Check graduation year range heuristic
    const yearMatches = [...rawText.matchAll(/\b(20\d{2}|19\d{2})\b/g)].map(m => parseInt(m[1], 10));
    if (yearMatches.length >= 2) {
      const validYears = yearMatches.filter(y => y >= 2005 && y <= 2026);
      if (validYears.length >= 2) {
        const minYear = Math.min(...validYears);
        const currentYear = new Date().getFullYear();
        estimatedYearsExperience = Math.min(15, Math.max(1, currentYear - minYear));
      }
    }
  }

  // Detect Highest Education
  let educationLevel = 'Bachelor\'s Degree';
  if (/phd|doctorate|doctor of philosophy/i.test(rawText)) {
    educationLevel = 'Ph.D. / Doctorate';
  } else if (/master|m\.s|m\.tech|mba|msc/i.test(rawText)) {
    educationLevel = 'Master\'s Degree';
  } else if (/bachelor|b\.s|b\.tech|bsc|bba/i.test(rawText)) {
    educationLevel = 'Bachelor\'s Degree';
  } else if (/associate|diploma/i.test(rawText)) {
    educationLevel = 'Associate / Diploma';
  }

  return {
    candidateName,
    email,
    phone,
    skills: detectedSkills,
    estimatedYearsExperience,
    educationLevel,
    rawTextLength: rawText.length,
    extractedSnippet: lines.slice(0, 15).join('\n')
  };
}

module.exports = {
  extractRawText,
  parseCandidateStructuredData
};
