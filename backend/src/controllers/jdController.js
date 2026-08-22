const db = require('../config/db');
const { v4: uuidv4 } = { v4: () => 'jd_' + Math.random().toString(36).substr(2, 9) };

exports.createJobDescription = (req, res) => {
  try {
    const { title, department, description, requiredSkills, minYearsExperience, minEducation } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    // Process skills list from comma-separated string or array
    let skillsArray = [];
    if (Array.isArray(requiredSkills)) {
      skillsArray = requiredSkills;
    } else if (typeof requiredSkills === 'string') {
      skillsArray = requiredSkills.split(',').map(s => s.trim()).filter(Boolean);
    }

    const newJD = {
      id: uuidv4(),
      title,
      department: department || 'Engineering',
      description,
      requiredSkills: skillsArray,
      minYearsExperience: parseInt(minYearsExperience, 10) || 2,
      minEducation: minEducation || 'Bachelor\'s Degree'
    };

    const saved = db.saveJobDescription(newJD);
    return res.status(201).json({ message: 'Job description created', jobDescription: saved });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getJobDescriptions = (req, res) => {
  try {
    const jds = db.getJobDescriptions();
    return res.json(jds);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getJobDescriptionById = (req, res) => {
  try {
    const jd = db.getJobDescriptionById(req.params.id);
    if (!jd) return res.status(404).json({ error: 'Job description not found' });
    return res.json(jd);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.deleteJobDescription = (req, res) => {
  try {
    db.deleteJobDescription(req.params.id);
    return res.json({ message: 'Job description deleted successfully' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
