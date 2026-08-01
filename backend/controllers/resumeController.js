const { v4: uuidv4 } = require('uuid');
const { s3, publishNotification } = require('../config/aws');
const { Resume } = require('../models');

// @route POST /api/resume/upload
exports.uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const studentId = req.user.id;
    const fileType = req.body.file_type === 'certificate' ? 'certificate' : 'resume';
    const key = `${fileType}s/${studentId}/${uuidv4()}-${req.file.originalname}`;

    let s3Url;
    if (process.env.AWS_ACCESS_KEY_ID && process.env.S3_BUCKET_NAME) {
      const uploadResult = await s3.upload({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: key,
        Body: req.file.buffer,
        ContentType: req.file.mimetype
      }).promise();
      s3Url = uploadResult.Location;
    } else {
      // Local/dev fallback when AWS credentials are not configured
      s3Url = `local-storage/${key}`;
    }

    const resume = await Resume.create({
      student_id: studentId,
      file_name: req.file.originalname,
      file_type: fileType,
      s3_url: s3Url
    });

    publishNotification(`New ${fileType} uploaded by student ID ${studentId}`, 'New File Upload');

    res.status(201).json({ success: true, message: 'File uploaded successfully', data: resume });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/resume/:studentId
exports.getResumesByStudent = async (req, res, next) => {
  try {
    const resumes = await Resume.findAll({ where: { student_id: req.params.studentId } });
    res.json({ success: true, count: resumes.length, data: resumes });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/resume/:id
exports.deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findByPk(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'File not found' });
    }

    if (req.user.role !== 'admin' && req.user.id !== resume.student_id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (process.env.AWS_ACCESS_KEY_ID && process.env.S3_BUCKET_NAME && !resume.s3_url.startsWith('local-storage')) {
      const key = resume.s3_url.split('.amazonaws.com/')[1];
      if (key) {
        await s3.deleteObject({ Bucket: process.env.S3_BUCKET_NAME, Key: key }).promise();
      }
    }

    await resume.destroy();
    res.json({ success: true, message: 'File deleted successfully' });
  } catch (err) {
    next(err);
  }
};
