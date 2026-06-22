const Razorpay = require('razorpay');
const Payment = require('../models/Payment');
const AthleteProfile = require('../models/AthleteProfile');
const Competition = require('../models/Competition');
const User = require('../models/User');
const { sendEmail } = require('./notificationController');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Order
const createOrder = async (req, res) => {
  try {
    const { amount, competitionId } = req.body;
    const userId = req.user.id;

    const options = {
      amount: amount * 100, // paise
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    const payment = await Payment.create({
      user: userId,
      competition: competitionId,
      amount,
      razorpayOrderId: order.id,
      status: 'pending'
    });

    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify Payment
const verifyPayment = async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    const body = razorpayOrderId + '|' + razorpayPaymentId;
    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpaySignature) {
      const payment = await Payment.findOne({ razorpayOrderId });
      if (payment) {
        payment.status = 'paid';
        payment.razorpayPaymentId = razorpayPaymentId;
        await payment.save();

        const profile = await AthleteProfile.findOne({ user: payment.user });
        if (profile) {
          profile.registrationStatus = 'approved';
          if (payment.competition) {
            // Avoid pushing duplicate competition if verified twice
            if (!profile.registeredCompetitions.includes(payment.competition)) {
              profile.registeredCompetitions.push(payment.competition);
              await Competition.findByIdAndUpdate(payment.competition, {
                $inc: { currentParticipants: 1 }
              });
            }
          }
          await profile.save();
        }

        // Send Notification Email
        try {
          const userObj = await User.findById(payment.user);
          if (userObj && userObj.email) {
            const subject = "Payment Successful - Registration Approved";
            const text = `Hello ${userObj.name}, your payment of ₹${payment.amount} was successful. Your registration is approved.`;
            const html = `<h3>Payment Successful</h3><p>Hello ${userObj.name},</p><p>Your payment of ₹${payment.amount} was successful. Your registration for the competition is approved.</p>`;
            await sendEmail(userObj.email, subject, text, html);
          }
        } catch (emailErr) {
          console.error('Failed to send success email:', emailErr);
        }
      }

      res.json({ success: true, message: 'Payment verified successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get All Payments
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, verifyPayment, getAllPayments };
