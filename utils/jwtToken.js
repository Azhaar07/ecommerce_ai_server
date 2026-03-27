const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

/**
 * Generate JWT token for a user
 * @param {Object} user - User object containing _id and role
 * @returns {String} JWT token
 */
const generateToken = (user) => {
  const payload = {
    userId: user._id,
    role: user.role
  };

  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRE
  });
};

/**
 * Verify JWT token
 * @param {String} token - JWT token to verify
 * @returns {Object} Decoded token payload
 * @throws {Error} If token is invalid or expired
 */
const verifyToken = (token) => {
  return jwt.verify(token, env.JWT_SECRET);
};

/**
 * Extract token from request headers
 * @param {Object} req - Express request object
 * @returns {String|null} Token string or null
 */
const extractTokenFromHeader = (req) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7); // Remove 'Bearer ' prefix
  }

  return null;
};

module.exports = {
  generateToken,
  verifyToken,
  extractTokenFromHeader
};
