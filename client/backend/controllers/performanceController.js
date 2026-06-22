const PerformanceLog = require('../models/PerformanceLog');
const AthleteProfile = require('../models/AthleteProfile');

// @desc    Log a new performance record
// @route   POST /api/performance/log
// @access  Private (Coach/Admin/Athlete self)
const logPerformance = async (req, res) => {
  try {
    const { athleteId, speed, strength, stamina, agility, skill, eventName } = req.body;

    const profile = await AthleteProfile.findById(athleteId);
    if (!profile) {
      return res.status(404).json({ message: 'Athlete profile not found' });
    }

    // Double-check permission: must be admin, coach of athlete, or the athlete user
    const isOwner = req.user.id === profile.user.toString();
    const isAdmin = req.user.role === 'admin';
    const isTheirCoach = req.user.role === 'coach' && profile.assignedCoach && profile.assignedCoach.toString() === req.user.id;

    if (!isOwner && !isAdmin && !isTheirCoach) {
      return res.status(403).json({ message: 'Not authorized to log performance for this athlete' });
    }

    // Parse values as numbers
    const speedNum = Number(speed);
    const strengthNum = Number(strength);
    const staminaNum = Number(stamina);
    const agilityNum = Number(agility);
    const skillNum = Number(skill);

    const overallRating = Math.round(
      (speedNum + strengthNum + staminaNum + agilityNum + skillNum) / 5
    );

    const log = new PerformanceLog({
      athlete: athleteId,
      loggedBy: req.user.id,
      metrics: {
        speed: speedNum,
        strength: strengthNum,
        stamina: staminaNum,
        agility: agilityNum,
        skill: skillNum
      },
      overallRating,
      eventName: eventName || 'Routine Assessment'
    });

    await log.save();
    res.status(201).json({ success: true, message: 'Performance metrics logged successfully', log });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in athlete's performance history
// @route   GET /api/performance/my-stats
// @access  Private (Athlete only)
const getMyPerformance = async (req, res) => {
  try {
    const profile = await AthleteProfile.findOne({ user: req.user.id });
    if (!profile) {
      return res.status(404).json({ message: 'Athlete profile not found' });
    }

    const logs = await PerformanceLog.find({ athlete: profile._id })
      .populate('loggedBy', 'name role')
      .sort({ createdAt: 1 }); // Ascending order to plot timeline

    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get specific athlete's performance history
// @route   GET /api/performance/athlete/:athleteId
// @access  Private (Coach/Admin)
const getAthletePerformance = async (req, res) => {
  try {
    const athleteId = req.params.athleteId;
    const profile = await AthleteProfile.findById(athleteId);
    if (!profile) {
      return res.status(404).json({ message: 'Athlete profile not found' });
    }

    const logs = await PerformanceLog.find({ athlete: athleteId })
      .populate('loggedBy', 'name role')
      .sort({ createdAt: 1 });

    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  logPerformance,
  getMyPerformance,
  getAthletePerformance
};
