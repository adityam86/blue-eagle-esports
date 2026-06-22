const User = require('../models/User');
const AthleteProfile = require('../models/AthleteProfile');

// @desc   Get all coaches
// @route  GET /api/coaches
const getCoaches = async (req, res) => {
  try {
    const coaches = await User.find({ role: 'coach' }).select('-password -otp -otpExpiry');
    res.json(coaches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update coach verification status
// @route  PUT /api/coaches/:id/verify
const verifyCoach = async (req, res) => {
  try {
    const { isVerified } = req.body;
    const coach = await User.findById(req.params.id);

    if (!coach || coach.role !== 'coach') {
      return res.status(404).json({ message: 'Coach not found' });
    }

    coach.isVerified = isVerified;
    await coach.save();

    res.json({ message: 'Coach verification updated', coach });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete coach
// @route  DELETE /api/coaches/:id
const deleteCoach = async (req, res) => {
  try {
    const coach = await User.findById(req.params.id);
    if (!coach || coach.role !== 'coach') {
      return res.status(404).json({ message: 'Coach not found' });
    }
    await coach.deleteOne();
    res.json({ message: 'Coach removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get coach's assigned athletes
// @route  GET /api/coaches/my-athletes
const getMyAthletes = async (req, res) => {
  try {
    const athletes = await AthleteProfile.find({ assignedCoach: req.user.id })
      .populate('user', 'name email mobile');
    res.json(athletes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Accept or reject athlete request
// @route  POST /api/coaches/respond-request
const respondToRequest = async (req, res) => {
  try {
    const { athleteId, action } = req.body; // action: 'accepted' or 'rejected'
    const profile = await AthleteProfile.findById(athleteId);
    if (!profile) {
      return res.status(404).json({ message: 'Athlete profile not found' });
    }

    if (!profile.assignedCoach || profile.assignedCoach.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to respond to this request' });
    }

    if (action === 'accepted') {
      profile.coachRequestStatus = 'accepted';
    } else {
      profile.coachRequestStatus = 'none';
      profile.assignedCoach = undefined;
    }

    await profile.save();
    res.json({ success: true, message: `Request ${action} successfully`, profile });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCoaches,
  verifyCoach,
  deleteCoach,
  getMyAthletes,
  respondToRequest
};
