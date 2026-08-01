const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Student } = require('../models');
const { publishNotification } = require('../config/aws');

const generateToken = (student) => {
  return jwt.sign(
    { id: student.id, role: student.role, email: student.email },
    process.env.JWT_SECRET || 'dev_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
};

// @route POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone, department, year, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    }

    const existing = await Student.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await Student.create({
      name, email, password: hashedPassword, phone, department, year,
      role: role === 'admin' ? 'admin' : 'student'
    });

    // Fire-and-forget SNS notification (does not block response)
    publishNotification(`New student registered: ${name} (${email})`, 'New Student Registration');

    const token = generateToken(student);

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: { id: student.id, name: student.name, email: student.email, role: student.role }
    });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const student = await Student.findOne({ where: { email } });
    if (!student) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(student);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { id: student.id, name: student.name, email: student.email, role: student.role }
    });
  } catch (err) {
    next(err);
  }
};
