const AthleteProfile = require('../models/AthleteProfile');
const User = require('../models/User');

// Save / Update Progress (Multi-step)
const saveRegistrationStep = async (req, res) => {
  try {
    const userId = req.user.id;
    const { step, data } = req.body;

    let profile = await AthleteProfile.findOne({ user: userId });

    if (!profile) {
      profile = new AthleteProfile({ user: userId });
    }

    // Update fields based on step
    Object.assign(profile, data);
    profile.currentStep = Math.max(profile.currentStep, step);

    if (step === 8) { // Final step
      profile.registrationStatus = 'submitted';
    }

    await profile.save();

    res.json({
      success: true,
      currentStep: profile.currentStep,
      registrationStatus: profile.registrationStatus,
      profile
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Current Registration Progress
const getRegistrationProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await AthleteProfile.findOne({ user: userId })
      .populate('user', 'name email mobile');

    if (!profile) {
      return res.json({ currentStep: 1, registrationStatus: 'draft' });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get All Athletes
const getAllAthletes = async (req, res) => {
  try {
    const athletes = await AthleteProfile.find()
      .populate('user', 'name email mobile')
      .sort({ createdAt: -1 });
    res.json(athletes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Update Document Status
const updateDocumentStatus = async (req, res) => {
  try {
    const { profileId, documentType, status, remark } = req.body;

    const profile = await AthleteProfile.findById(profileId);
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    const doc = profile.documents.find(d => d.documentType === documentType);
    if (doc) {
      doc.status = status;
      doc.remark = remark;
    } else {
      profile.documents.push({ documentType, status, remark });
    }

    await profile.save();
    res.json({ message: 'Document status updated', profile });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Athlete: Request a Coach
const requestCoach = async (req, res) => {
  try {
    const coachId = req.params.id;
    const userId = req.user.id;

    const coach = await User.findById(coachId);
    if (!coach || coach.role !== 'coach') {
      return res.status(404).json({ message: 'Coach not found' });
    }

    let profile = await AthleteProfile.findOne({ user: userId });
    if (!profile) {
      profile = new AthleteProfile({ user: userId });
    }

    profile.assignedCoach = coachId;
    profile.coachRequestStatus = 'pending';
    await profile.save();

    res.json({ success: true, message: 'Coach requested successfully', profile });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Athlete: Get current Coach Status
const getMyCoach = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await AthleteProfile.findOne({ user: userId })
      .populate('assignedCoach', 'name email mobile isVerified');

    if (!profile || !profile.assignedCoach) {
      return res.json({ assignedCoach: null, coachRequestStatus: 'none' });
    }

    res.json({
      assignedCoach: profile.assignedCoach,
      coachRequestStatus: profile.coachRequestStatus
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  saveRegistrationStep,
  getRegistrationProgress,
  getAllAthletes,
  updateDocumentStatus,
  requestCoach,
  getMyCoach
};
