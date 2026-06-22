const mongoose = require('mongoose');

const AthleteProfileSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  // Step 1: Personal Details
  fullName: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  age: { type: Number },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  bloodGroup: String,
  mobile: { type: String, required: true },
  email: { type: String, required: true },

  // Step 2: Parent/Guardian
  fatherName: String,
  motherName: String,
  guardianName: String,
  parentMobile: String,
  parentEmail: String,

  // Step 3: Address
  address: String,
  city: String,
  state: String,
  pinCode: String,
  country: { type: String, default: 'India' },

  // Step 4: Club / Representation
  clubName: String,
  stateRepresentation: String,
  district: String,

  // Step 5: Competition Details
  ageGroup: String,
  category: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  events: [String], // Multi-select events

  // Documents
  documents: [{
    documentType: { 
      type: String, 
      enum: ['passportPhoto', 'aadhaar', 'birthCertificate', 'bonafide', 'nocClub', 'nocState', 'insurance', 'achievement', 'medical'] 
    },
    url: String,
    fileName: String,
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    remark: String,
    uploadedAt: { type: Date, default: Date.now }
  }],

  // Insurance
  insurance: {
    provider: String,
    policyNumber: String,
    validTill: Date
  },

  // Status
  registrationStatus: { 
    type: String, 
    enum: ['draft', 'submitted', 'under_review', 'approved', 'rejected'],
    default: 'draft' 
  },
  currentStep: { type: Number, default: 1 },
  registeredCompetitions: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Competition' 
  }],
  assignedCoach: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  coachRequestStatus: {
    type: String,
    enum: ['none', 'pending', 'accepted', 'rejected'],
    default: 'none'
  },
}, { timestamps: true });

module.exports = mongoose.model('AthleteProfile', AthleteProfileSchema);
