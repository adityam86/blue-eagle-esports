const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = 'uploads/documents';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.memoryStorage(); // Store in memory for compression

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|pdf/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Only JPG, PNG, and PDF files are allowed!'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: fileFilter
});

// Compression & Save Function
const processAndSaveFile = async (file, documentType) => {
  const filename = `${Date.now()}-${documentType}-${file.originalname}`;
  const filepath = path.join(uploadDir, filename);

  if (file.mimetype === 'application/pdf') {
    // Save PDF as is
    fs.writeFileSync(filepath, file.buffer);
  } else {
    // Compress Image
    await sharp(file.buffer)
      .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 75 })
      .toFile(filepath);
  }

  return {
    url: `/uploads/documents/${filename}`,
    fileName: filename,
    fileType: file.mimetype
  };
};

module.exports = { upload, processAndSaveFile };
