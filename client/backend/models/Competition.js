const mongoose = require('mongoose');

const CompetitionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  
  // Categorization
  ageGroup: { 
    type: String, 
    enum: ['U-8', 'U-10', 'U-12', 'U-14', 'U-16', 'U-18', 'Open', 'Senior'],
    required: true 
  },
  category: { 
    type: String, 
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true 
  },
  
  sport: { type: String, default: 'General' },
  venue: String,
  date: { type: Date, required: true },
  registrationDeadline: { type: Date, required: true },
  
  fees: {
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' }
  },
  
  maxParticipants: Number,
  currentParticipants: { type: Number, default: 0 },
  
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  
  rules: [String],
  isActive: { type: Boolean, default: true },
  results: [{
    athlete: { type: mongoose.Schema.Types.ObjectId, ref: 'AthleteProfile' },
    score: Number,
    rank: Number,
    medal: { type: String, enum: ['Gold', 'Silver', 'Bronze', 'Participant', 'None'], default: 'None' },
    remark: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Competition', CompetitionSchema);
