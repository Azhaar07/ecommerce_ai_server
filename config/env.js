const path = require('path');

// Load environment variables from .env file
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// Environment configuration object
const env = {
  // Server
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database
  MONGODB_URI: process.env.MONGODB_URI,

  // JWT
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',

  // CORS
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:3000'
};

// Validate required environment variables
const validateEnv = () => {
  const required = ['MONGODB_URI', 'JWT_SECRET'];
  const missing = required.filter(key => !env[key] || env[key].includes('your-') || env[key].includes('username:password'));

  if (missing.length > 0) {
    console.error('Missing or invalid required environment variables:');
    missing.forEach(key => {
      console.error(`  - ${key}`);
    });
    console.error('\nPlease update your .env file with valid values.');
    process.exit(1);
  }
};

module.exports = { env, validateEnv };
