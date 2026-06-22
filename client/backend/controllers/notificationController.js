const nodemailer = require('nodemailer');

// Set up Nodemailer transporter using dummy/test account or real environment variables
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: process.env.SMTP_PORT || 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Helper to wrap email sending
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Sports Club" <${process.env.SMTP_USER || 'no-reply@sportsclub.com'}>`,
      to,
      subject,
      text,
      html,
    });
    console.log('Message sent: %s', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Admin: Send custom email notification
const sendCustomNotification = async (req, res) => {
  try {
    const { to, subject, message } = req.body;
    
    if (!to || !subject || !message) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    await sendEmail(to, subject, message, `<p>${message}</p>`);
    
    res.json({ success: true, message: 'Notification sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Webhook / automated internal trigger for registration
const sendRegistrationAlert = async (req, res) => {
  try {
    const { email, name } = req.user; // assuming req.user from auth middleware
    
    const subject = "Registration Received - Sports Club";
    const text = `Hello ${name}, your registration has been successfully received and is currently under review.`;
    const html = `<h3>Welcome to Sports Club!</h3><p>Hello ${name},</p><p>Your registration has been successfully received and is currently under review.</p><p>We will notify you once it is approved.</p>`;

    await sendEmail(email, subject, text, html);

    res.json({ success: true, message: 'Registration alert sent' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  sendCustomNotification,
  sendRegistrationAlert,
  sendEmail // exported for internal use by other controllers if needed
};
