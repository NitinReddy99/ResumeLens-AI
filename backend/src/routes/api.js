const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const resumeController = require('../controllers/resumeController');
const jdController = require('../controllers/jdController');
const screeningController = require('../controllers/screeningController');
const seedController = require('../controllers/seedController');

// Multer Upload Configuration
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.mimetype === 'text/plain' || file.originalname.endsWith('.pdf') || file.originalname.endsWith('.txt')) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and TXT files are allowed'));
    }
  }
});

// Resumes Endpoints
router.post('/resumes/upload', upload.single('resume'), resumeController.uploadResume);
router.get('/resumes', resumeController.getResumes);
router.get('/resumes/:id', resumeController.getResumeById);
router.delete('/resumes/:id', resumeController.deleteResume);

// Job Descriptions Endpoints
router.post('/jds', jdController.createJobDescription);
router.get('/jds', jdController.getJobDescriptions);
router.get('/jds/:id', jdController.getJobDescriptionById);
router.delete('/jds/:id', jdController.deleteJobDescription);

// Screening Endpoints
router.post('/screen', screeningController.runScreening);
router.post('/screen/batch', screeningController.batchScreening);
router.get('/screenings/:jdId', screeningController.getScreeningsByJd);
router.patch('/screenings/:id/shortlist', screeningController.updateShortlistStatus);

// Seed Endpoint
router.post('/seed', seedController.seedData);

module.exports = router;
