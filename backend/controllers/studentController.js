const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');
const { Student, Resume } = require('../models');

// @route GET /api/students  (Admin) - list + search
exports.getAllStudents = async (req, res, next) => {
  try {
    const { search, department, year } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ];
    }
    if (department) where.department = department;
    if (year) where.year = year;

    const students = await Student.findAll({
      where,
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']]
    });

    res.json({ success: true, count: students.length, data: students });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/students/:id
exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [{ model: Resume }]
    });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/students (Admin creates a student record)
exports.createStudent = async (req, res, next) => {
  try {
    const { name, email, password, phone, department, year } = req.body;
    const hashedPassword = await bcrypt.hash(password || 'Student@123', 10);

    const student = await Student.create({ name, email, password: hashedPassword, phone, department, year });
    const { password: _pw, ...studentData } = student.toJSON();

    res.status(201).json({ success: true, data: studentData });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/students/:id
exports.updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // Students can only update their own profile unless admin
    if (req.user.role !== 'admin' && req.user.id !== student.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this profile' });
    }

    const { name, phone, department, year, password } = req.body;
    if (name) student.name = name;
    if (phone) student.phone = phone;
    if (department) student.department = department;
    if (year) student.year = year;
    if (password) student.password = await bcrypt.hash(password, 10);

    await student.save();
    const { password: _pw, ...studentData } = student.toJSON();

    res.json({ success: true, message: 'Profile updated successfully', data: studentData });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/students/:id (Admin only)
exports.deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    await student.destroy();
    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/students/reports/summary (Admin) - simple report generation
exports.generateReport = async (req, res, next) => {
  try {
    const total = await Student.count();
    const byDepartment = await Student.findAll({
      attributes: ['department', [Student.sequelize.fn('COUNT', Student.sequelize.col('id')), 'count']],
      group: ['department']
    });
    res.json({ success: true, totalStudents: total, byDepartment });
  } catch (err) {
    next(err);
  }
};
