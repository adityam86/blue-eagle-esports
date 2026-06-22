const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const {
  saveRegistrationStep,
  getRegistrationProgress,
  getAllAthletes,
  updateDocumentStatus,
  requestCoach,
  getMyCoach
} = require('../controllers/registrationController');
const { uploadDocument, getProfileDocuments } = require('../controllers/documentController');

router.post('/save-step', protect, authorize('athlete', 'admin'), saveRegistrationStep);
router.get('/progress', protect, authorize('athlete', 'admin'), getRegistrationProgress);
router.post('/request-coach/:id', protect, authorize('athlete', 'admin'), requestCoach);
router.get('/my-coach', protect, authorize('athlete', 'admin'), getMyCoach);

router.get('/all', protect, authorize('admin'), getAllAthletes);
router.put('/document-status', protect, authorize('admin'), updateDocumentStatus);

// Document Upload Route
router.post('/upload-document', 
  protect, 
  authorize('athlete', 'admin'),
  upload.single('document'), 
  uploadDocument
);

router.get('/documents/:profileId', protect, authorize('admin'), getProfileDocuments);

module.exports = router;
