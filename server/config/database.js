const { Sequelize } = require('sequelize');

// Database configuration
// Update these values according to your MySQL configuration
const sequelize = new Sequelize('tepfolio_db', 'root', 'password', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false, // Set to console.log to see SQL queries
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  define: {
    timestamps: true,
    underscored: true
  }
});

// Test database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connection established successfully.');
  } catch (error) {
    console.error('✗ Unable to connect to the database:', error);
  }
};

module.exports = {
  sequelize,
  testConnection
};
