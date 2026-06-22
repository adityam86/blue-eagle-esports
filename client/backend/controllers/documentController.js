const AthleteProfile = require('../models/AthleteProfile');
const { processAndSaveFile } = require('../middleware/upload');

// Upload Document
const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { documentType } = req.body;
    const userId = req.user.id;

    const profile = await AthleteProfile.findOne({ user: userId });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const fileData = await processAndSaveFile(req.file, documentType);

    // Add or update document
    const existingDocIndex = profile.documents.findIndex(
      doc => doc.documentType === documentType
    );

    const newDoc = {
      documentType,
      url: fileData.url,
      fileName: fileData.fileName,
      status: 'pending',
      uploadedAt: new Date()
    };

    if (existingDocIndex !== -1) {
      profile.documents[existingDocIndex] = newDoc;
    } else {
      profile.documents.push(newDoc);
    }

    await profile.save();

    res.json({
      success: true,
      message: 'Document uploaded and compressed successfully',
      document: newDoc
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get All Documents for a Profile (Admin)
const getProfileDocuments = async (req, res) => {
  try {
    const { profileId } = req.params;
    const profile = await AthleteProfile.findById(profileId);
    
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    res.json(profile.documents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadDocument, getProfileDocuments };
