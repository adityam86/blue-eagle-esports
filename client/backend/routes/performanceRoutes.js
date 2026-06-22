const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  logPerformance,
  getMyPerformance,
  getAthletePerformance
} = require('../controllers/performanceController');

router.use(protect);

router.post('/log', logPerformance);
router.get('/my-stats', getMyPerformance);
router.get('/athlete/:athleteId', getAthletePerformance);

module.exports = router;
