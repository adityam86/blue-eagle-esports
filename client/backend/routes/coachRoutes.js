const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { 
  getCoaches, 
  verifyCoach, 
  deleteCoach,
  getMyAthletes,
  respondToRequest
} = require('../controllers/coachController');

router.use(protect);

// Publicly available to logged-in users (e.g. athletes selecting coaches)
router.get('/', getCoaches);

// Coach specific routes
router.get('/my-athletes', authorize('coach', 'admin'), getMyAthletes);
router.post('/respond-request', authorize('coach', 'admin'), respondToRequest);

// Administrative routes
router.put('/:id/verify', authorize('admin'), verifyCoach);
router.delete('/:id', authorize('admin'), deleteCoach);

module.exports = router;
