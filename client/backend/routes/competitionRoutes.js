const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createCompetition,
  getCompetitions,
  getFilteredCompetitions,
  getAllCompetitionsAdmin,
  updateCompetition,
  deleteCompetition,
  submitCompetitionResults,
  getCompetitionLeaderboard
} = require('../controllers/competitionController');

router.post('/', protect, authorize('admin'), createCompetition);           // Only Admin
router.put('/:id', protect, authorize('admin'), updateCompetition);         // Only Admin
router.delete('/:id', protect, authorize('admin'), deleteCompetition);      // Only Admin
router.get('/', getCompetitions);                                           // Public
router.get('/my', protect, authorize('athlete', 'admin'), getFilteredCompetitions); // Athlete
router.get('/admin', protect, authorize('admin'), getAllCompetitionsAdmin);
router.post('/:id/results', protect, authorize('admin'), submitCompetitionResults); // Admin
router.get('/:id/leaderboard', getCompetitionLeaderboard);                         // Public

module.exports = router;
