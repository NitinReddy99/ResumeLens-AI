const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname, '../../data');
const DB_FILE = path.join(DB_DIR, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initial DB Structure
const initialData = {
  resumes: [],
  jobDescriptions: [],
  screenings: []
};

// Initialize DB file if not present
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
}

const getDB = () => {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database file:', err);
    return initialData;
  }
};

const saveDB = (data) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing database file:', err);
  }
};

module.exports = {
  // Resumes CRUD
  getResumes: () => getDB().resumes,
  getResumeById: (id) => getDB().resumes.find(r => r.id === id),
  saveResume: (resume) => {
    const db = getDB();
    const existingIdx = db.resumes.findIndex(r => r.id === resume.id);
    if (existingIdx >= 0) {
      db.resumes[existingIdx] = { ...db.resumes[existingIdx], ...resume, updatedAt: new Date().toISOString() };
    } else {
      db.resumes.unshift({ ...resume, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    saveDB(db);
    return resume;
  },
  deleteResume: (id) => {
    const db = getDB();
    db.resumes = db.resumes.filter(r => r.id !== id);
    db.screenings = db.screenings.filter(s => s.resumeId !== id);
    saveDB(db);
  },

  // Job Descriptions CRUD
  getJobDescriptions: () => getDB().jobDescriptions,
  getJobDescriptionById: (id) => getDB().jobDescriptions.find(j => j.id === id),
  saveJobDescription: (jd) => {
    const db = getDB();
    const existingIdx = db.jobDescriptions.findIndex(j => j.id === jd.id);
    if (existingIdx >= 0) {
      db.jobDescriptions[existingIdx] = { ...db.jobDescriptions[existingIdx], ...jd, updatedAt: new Date().toISOString() };
    } else {
      db.jobDescriptions.unshift({ ...jd, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    saveDB(db);
    return jd;
  },
  deleteJobDescription: (id) => {
    const db = getDB();
    db.jobDescriptions = db.jobDescriptions.filter(j => j.id !== id);
    db.screenings = db.screenings.filter(s => s.jdId !== id);
    saveDB(db);
  },

  // Screenings CRUD
  getScreenings: (jdId) => {
    const db = getDB();
    if (jdId) {
      return db.screenings.filter(s => s.jdId === jdId);
    }
    return db.screenings;
  },
  getScreeningById: (id) => getDB().screenings.find(s => s.id === id),
  saveScreening: (screening) => {
    const db = getDB();
    const existingIdx = db.screenings.findIndex(s => s.id === screening.id || (s.jdId === screening.jdId && s.resumeId === screening.resumeId));
    if (existingIdx >= 0) {
      db.screenings[existingIdx] = { ...db.screenings[existingIdx], ...screening, updatedAt: new Date().toISOString() };
    } else {
      db.screenings.unshift({ ...screening, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    saveDB(db);
    return screening;
  },
  updateScreeningStatus: (id, isShortlisted, statusNotes) => {
    const db = getDB();
    const screening = db.screenings.find(s => s.id === id);
    if (screening) {
      screening.isShortlisted = isShortlisted;
      if (statusNotes !== undefined) screening.statusNotes = statusNotes;
      screening.updatedAt = new Date().toISOString();
      saveDB(db);
    }
    return screening;
  },
  deleteScreening: (id) => {
    const db = getDB();
    db.screenings = db.screenings.filter(s => s.id !== id);
    saveDB(db);
  },
  resetDatabase: () => {
    saveDB(initialData);
  }
};
