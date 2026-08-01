const { Sequelize } = require('sequelize');
require('dotenv').config();

// MySQL connection (Amazon RDS in production, local MySQL container in dev)
const sequelize = new Sequelize(
  process.env.DB_NAME || 'student_management',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'password',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL (RDS) connection established successfully.');
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
