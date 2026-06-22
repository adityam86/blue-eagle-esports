const mongoose = require('mongoose');

const PerformanceLogSchema = new mongoose.Schema({
  athlete: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AthleteProfile',
    required: true
  },
  loggedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  metrics: {
    speed: { type: Number, required: true, min: 0, max: 100 },
    strength: { type: Number, required: true, min: 0, max: 100 },
    stamina: { type: Number, required: true, min: 0, max: 100 },
    agility: { type: Number, required: true, min: 0, max: 100 },
    skill: { type: Number, required: true, min: 0, max: 100 }
  },
  overallRating: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  eventName: {
    type: String,
    default: 'Routine Assessment'
  }
}, { timestamps: true });

module.exports = mongoose.model('PerformanceLog', PerformanceLogSchema);
