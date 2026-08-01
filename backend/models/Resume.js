const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Student = require('./Student');

const Resume = sequelize.define('Resume', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  student_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Student, key: 'id' }
  },
  file_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  file_type: {
    type: DataTypes.ENUM('resume', 'certificate'),
    defaultValue: 'resume'
  },
  s3_url: {
    type: DataTypes.STRING,
    allowNull: false
  },
  uploaded_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'resumes',
  timestamps: false
});

Student.hasMany(Resume, { foreignKey: 'student_id', onDelete: 'CASCADE' });
Resume.belongsTo(Student, { foreignKey: 'student_id' });

module.exports = Resume;
