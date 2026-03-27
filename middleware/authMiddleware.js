const { verifyToken, extractTokenFromHeader } = require('../utils/jwtToken');
const User = require('../models/User');
const { ApiError, asyncHandler } = require('./errorMiddleware');

/**
 * Middleware to verify JWT token and attach user to request
 */
const authenticate = asyncHandler(async (req, res, next) => {
  // Extract token from header
  const token = extractTokenFromHeader(req);

  if (!token) {
    throw new ApiError('Access denied. No token provided.', 401);
  }

  try {
    // Verify token
    const decoded = verifyToken(token);

    // Find user by id
    const user = await User.findById(decoded.userId);

    if (!user) {
      throw new ApiError('User not found', 404);
    }

    // Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    throw new ApiError('Invalid token', 401);
  }
});

/**
 * Middleware to authorize specific roles
 * @param {...String} roles - Allowed roles
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError('Authentication required', 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ApiError('Access denied. Insufficient permissions.', 403));
    }

    next();
  };
};

/**
 * Optional authentication - attaches user if token is valid, but doesn't require it
 */
const optionalAuth = asyncHandler(async (req, res, next) => {
  const token = extractTokenFromHeader(req);

  if (token) {
    try {
      const decoded = verifyToken(token);
      const user = await User.findById(decoded.userId);
      if (user) {
        req.user = user;
      }
    } catch (error) {
      // Silently fail for optional auth
    }
  }

  next();
});

module.exports = {
  authenticate,
  authorize,
  optionalAuth
};
