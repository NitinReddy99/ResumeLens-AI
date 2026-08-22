const db = require('../config/db');
const { evaluateCandidate } = require('../services/llmService');
const { v4: uuidv4 } = { v4: () => 'scr_' + Math.random().toString(36).substr(2, 9) };

exports.runScreening = async (req, res) => {
  try {
    const { resumeId, jdId, apiKey } = req.body;

    if (!resumeId || !jdId) {
      return res.status(400).json({ error: 'Both resumeId and jdId are required' });
    }

    const resume = db.getResumeById(resumeId);
    const jd = db.getJobDescriptionById(jdId);

    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    if (!jd) return res.status(404).json({ error: 'Job description not found' });

    // Perform LLM / Semantic Evaluation
    const evaluation = await evaluateCandidate(resume, jd, apiKey);

    const screeningRecord = {
      id: uuidv4(),
      resumeId,
      jdId,
      candidateName: resume.candidateName,
      email: resume.email,
      phone: resume.phone,
      jdTitle: jd.title,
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
      isShortlisted: evaluation.overallScore >= 7.5, // Auto-shortlist if score >= 7.5
      statusNotes: ''
    };

    const saved = db.saveScreening(screeningRecord);
    return res.status(201).json({ message: 'Screening evaluation complete', screening: saved });
  } catch (err) {
    console.error('Error running screening:', err);
    return res.status(500).json({ error: 'Screening evaluation failed: ' + err.message });
  }
};

exports.batchScreening = async (req, res) => {
  try {
    const { jdId, apiKey } = req.body;
    if (!jdId) return res.status(400).json({ error: 'jdId is required' });

    const jd = db.getJobDescriptionById(jdId);
    if (!jd) return res.status(404).json({ error: 'Job Description not found' });

    const resumes = db.getResumes();
    if (resumes.length === 0) {
      return res.status(400).json({ error: 'No resumes available to screen' });
    }

    const results = [];
    for (const resume of resumes) {
      const evaluation = await evaluateCandidate(resume, jd, apiKey);
      const screeningRecord = {
        id: uuidv4(),
        resumeId: resume.id,
        jdId: jd.id,
        candidateName: resume.candidateName,
        email: resume.email,
        phone: resume.phone,
        jdTitle: jd.title,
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
      results.push(db.saveScreening(screeningRecord));
    }

    return res.json({ message: `Successfully screened ${results.length} candidate resumes`, screenings: results });
  } catch (err) {
    console.error('Batch screening failed:', err);
    return res.status(500).json({ error: 'Batch screening failed: ' + err.message });
  }
};

exports.getScreeningsByJd = (req, res) => {
  try {
    const screenings = db.getScreenings(req.params.jdId);
    return res.json(screenings);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.updateShortlistStatus = (req, res) => {
  try {
    const { isShortlisted, statusNotes } = req.body;
    const updated = db.updateScreeningStatus(req.params.id, isShortlisted, statusNotes);
    if (!updated) return res.status(404).json({ error: 'Screening record not found' });
    return res.json({ message: 'Shortlist status updated', screening: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
