const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  athleteProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'AthleteProfile' },
  competition: { type: mongoose.Schema.Types.ObjectId, ref: 'Competition' },
  
  amount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  
  razorpayOrderId: String,
  razorpayPaymentId: String,
  status: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  
  paymentMethod: String,
  receiptUrl: String,
}, { timestamps: true });

module.exports = mongoose.model('Payment', PaymentSchema);
