const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { createOrder, verifyPayment, getAllPayments } = require('../controllers/paymentController');

router.post('/create-order', protect, authorize('athlete', 'admin'), createOrder);
router.post('/verify', protect, authorize('athlete', 'admin'), verifyPayment);
router.get('/all', protect, authorize('admin'), getAllPayments);

module.exports = router;
