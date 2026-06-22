const Competition = require('../models/Competition');
const AthleteProfile = require('../models/AthleteProfile');

// @desc   Create Competition (Admin Only)
const createCompetition = async (req, res) => {
  try {
    const competition = await Competition.create(req.body);
    res.status(201).json(competition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get All Competitions
const getCompetitions = async (req, res) => {
  try {
    const competitions = await Competition.find({ isActive: true })
      .sort({ date: 1 });
    res.json(competitions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get Filtered Competitions for Athlete
const getFilteredCompetitions = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await AthleteProfile.findOne({ user: userId });

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const query = {
      isActive: true,
      status: 'upcoming',
      date: { $gte: new Date() }
    };

    if (profile.age) {
      query.ageGroup = { $in: getSuitableAgeGroups(profile.age) };
    }
    if (profile.category) {
      query.category = profile.category;
    }

    const competitions = await Competition.find(query).sort({ date: 1 });
    res.json(competitions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSuitableAgeGroups = (age) => {
  if (age <= 8) return ['U-8'];
  if (age <= 10) return ['U-8', 'U-10'];
  if (age <= 12) return ['U-10', 'U-12'];
  if (age <= 14) return ['U-12', 'U-14'];
  if (age <= 16) return ['U-14', 'U-16'];
  if (age <= 18) return ['U-16', 'U-18'];
  return ['Open', 'Senior'];
};

// Admin: Get All Competitions (including inactive)
const getAllCompetitionsAdmin = async (req, res) => {
  try {
    const competitions = await Competition.find().sort({ createdAt: -1 });
    res.json(competitions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update Competition (Admin Only)
const updateCompetition = async (req, res) => {
  try {
    const competition = await Competition.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!competition) return res.status(404).json({ message: 'Competition not found' });
    res.json(competition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete Competition (Admin Only)
const deleteCompetition = async (req, res) => {
  try {
    const competition = await Competition.findByIdAndDelete(req.params.id);
    if (!competition) return res.status(404).json({ message: 'Competition not found' });
    res.json({ message: 'Competition deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Submit Results for Competition (Admin Only)
// @route  POST /api/competitions/:id/results
const submitCompetitionResults = async (req, res) => {
  try {
    const { results } = req.body; // Array: [{ athlete: 'ID', score: Number, rank: Number, medal: 'Gold/Silver/Bronze/Participant/None', remark: 'Good effort' }]
    const competition = await Competition.findById(req.params.id);

    if (!competition) {
      return res.status(404).json({ message: 'Competition not found' });
    }

    competition.results = results.map(r => ({
      athlete: r.athleteId || r.athlete,
      score: Number(r.score || 0),
      rank: Number(r.rank || 99),
      medal: r.medal || 'None',
      remark: r.remark || ''
    }));

    competition.status = 'completed'; // auto mark as completed when results are filed
    await competition.save();

    res.json({ success: true, message: 'Competition results logged successfully', competition });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get Competition Leaderboard / Results
// @route  GET /api/competitions/:id/leaderboard
const getCompetitionLeaderboard = async (req, res) => {
  try {
    const competition = await Competition.findById(req.params.id)
      .populate({
        path: 'results.athlete',
        populate: { path: 'user', select: 'name email' }
      });

    if (!competition) {
      return res.status(404).json({ message: 'Competition not found' });
    }

    // Sort results by rank (ascending)
    const sortedResults = competition.results.sort((a, b) => a.rank - b.rank);

    res.json({
      competitionName: competition.name,
      sport: competition.sport,
      date: competition.date,
      status: competition.status,
      results: sortedResults
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCompetition,
  getCompetitions,
  getFilteredCompetitions,
  getAllCompetitionsAdmin,
  updateCompetition,
  deleteCompetition,
  submitCompetitionResults,
  getCompetitionLeaderboard
};
