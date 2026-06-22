const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { generateCertificate, verifyCertificate } = require('../controllers/certificateController');

router.post('/generate', protect, authorize('athlete', 'admin'), generateCertificate);
router.get('/verify/:id', verifyCertificate); // Publicly accessible

module.exports = router;
