const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');
const AthleteProfile = require('../models/AthleteProfile');
const Competition = require('../models/Competition');

// Generate Certificate
const generateCertificate = async (req, res) => {
  try {
    const { registrationId, medal } = req.body; // medal: Gold, Silver, Bronze, Participant

    const profile = await AthleteProfile.findById(registrationId).populate('user');
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    const doc = new PDFDocument({ size: 'A4', layout: 'landscape' });
    const filename = `certificate-${Date.now()}.pdf`;
    const filepath = path.join('uploads/certificates', filename);

    if (!fs.existsSync('uploads/certificates')) {
      fs.mkdirSync('uploads/certificates', { recursive: true });
    }

    const stream = fs.createWriteStream(filepath);
    doc.pipe(stream);

    doc.rect(0, 0, doc.page.width, doc.page.height).fill('#f8fafc');
    doc.fontSize(32).font('Helvetica-Bold').fillColor('#1e40af')
       .text('SPORTS CLUB', { align: 'center' });
    doc.fontSize(18).fillColor('#334155')
       .text('Certificate of Achievement', { align: 'center' });

    doc.moveDown(2);
    doc.fontSize(24).fillColor('#1e3a8a')
       .text(profile.fullName, { align: 'center' });

    doc.moveDown(1);
    doc.fontSize(16).fillColor('#475569')
       .text('has successfully participated in', { align: 'center' });

    doc.moveDown(0.5);
    doc.fontSize(20).fillColor('#1e40af').text(req.body.competitionName || 'State Level Competition', { align: 'center' });

    if (medal && medal !== 'Participant') {
      doc.moveDown(1);
      doc.fontSize(28).fillColor('#d97706').text(`${medal} Medal`, { align: 'center' });
    }

    doc.moveDown(2);
    doc.fontSize(14).fillColor('#64748b')
       .text(`Date: ${new Date().toLocaleDateString('en-IN')}`, { align: 'center' });

    // Generate Verification QR Code
    const verificationUrl = `http://localhost:5173/verify-certificate/${profile._id}`;
    const qrDataUrl = await QRCode.toDataURL(verificationUrl);
    doc.image(qrDataUrl, 80, 410, { width: 75 });
    doc.fontSize(8).fillColor('#64748b').text('Scan to Verify Authenticity', 65, 490);

    doc.fontSize(12).text('Authorized Signature', 500, 450);
    doc.text('________________________', 480, 470);

    doc.end();

    stream.on('finish', async () => {
      res.json({
        success: true,
        certificateUrl: `/uploads/certificates/${filename}`,
        message: 'Certificate generated successfully'
      });
    });

    stream.on('error', (err) => {
      res.status(500).json({ message: err.message });
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Verify Athlete Registration / Certificate Publicly
// @route  GET /api/certificates/verify/:id
const verifyCertificate = async (req, res) => {
  try {
    const profile = await AthleteProfile.findById(req.params.id).populate('user', 'name email mobile');
    if (!profile) {
      return res.status(404).json({ verified: false, message: 'Certificate verification failed. Profile not found.' });
    }

    res.json({
      verified: true,
      athleteName: profile.fullName,
      email: profile.email,
      clubName: profile.clubName || 'N/A',
      state: profile.state || 'N/A',
      ageGroup: profile.ageGroup || 'N/A',
      category: profile.category || 'N/A',
      status: profile.registrationStatus,
      registeredAt: profile.createdAt
    });
  } catch (error) {
    res.status(500).json({ verified: false, message: error.message });
  }
};

module.exports = { 
  generateCertificate,
  verifyCertificate
};