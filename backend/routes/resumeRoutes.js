const express = require('express');
const router = express.Router();
const { uploadResume, getResumesByStudent, deleteResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', protect, upload.single('file'), uploadResume);
router.get('/:studentId', protect, getResumesByStudent);
router.delete('/:id', protect, deleteResume);

module.exports = router;
