const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { sendCustomNotification, sendRegistrationAlert } = require('../controllers/notificationController');

// Athlete triggers registration alert (or could be triggered automatically by backend logic)
router.post('/registration-alert', protect, sendRegistrationAlert);

// Admin can send custom notifications to anyone
router.post('/send', protect, authorize('admin'), sendCustomNotification);

module.exports = router;
