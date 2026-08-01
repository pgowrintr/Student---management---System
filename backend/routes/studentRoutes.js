const express = require('express');
const router = express.Router();
const {
  getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent, generateReport
} = require('../controllers/studentController');
const { protect, requireRole } = require('../middleware/auth');

router.get('/reports/summary', protect, requireRole('admin'), generateReport);
router.get('/', protect, requireRole('admin'), getAllStudents);
router.get('/:id', protect, getStudentById);
router.post('/', protect, requireRole('admin'), createStudent);
router.put('/:id', protect, updateStudent);
router.delete('/:id', protect, requireRole('admin'), deleteStudent);

module.exports = router;
