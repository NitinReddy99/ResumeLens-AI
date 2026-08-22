const db = require('../config/db');
const { extractRawText, parseCandidateStructuredData } = require('../services/pdfParser');
const { v4: uuidv4 } = { v4: () => 'res_' + Math.random().toString(36).substr(2, 9) };

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { path: filePath, originalname: fileName, mimetype } = req.file;

    // Extract raw text from PDF/TXT
    const rawText = await extractRawText(filePath, mimetype);

    // Extract structured data
    const structuredData = parseCandidateStructuredData(rawText, fileName);

    const newResume = {
      id: uuidv4(),
      fileName,
      filePath,
      mimetype,
      candidateName: structuredData.candidateName,
      email: structuredData.email,
      phone: structuredData.phone,
      skills: structuredData.skills,
      estimatedYearsExperience: structuredData.estimatedYearsExperience,
      educationLevel: structuredData.educationLevel,
      rawText: rawText,
      extractedSnippet: structuredData.extractedSnippet
    };

    const saved = db.saveResume(newResume);
    return res.status(201).json({
      message: 'Resume uploaded and parsed successfully',
      resume: saved
    });
  } catch (err) {
    console.error('Error in uploadResume:', err);
    return res.status(500).json({ error: 'Failed to parse and store resume: ' + err.message });
  }
};

exports.getResumes = (req, res) => {
  try {
    const resumes = db.getResumes();
    return res.json(resumes);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getResumeById = (req, res) => {
  try {
    const resume = db.getResumeById(req.params.id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    return res.json(resume);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.deleteResume = (req, res) => {
  try {
    db.deleteResume(req.params.id);
    return res.json({ message: 'Resume deleted successfully' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
