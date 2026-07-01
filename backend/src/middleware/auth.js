const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

// ============================================
// CloudWise - Authentication Middleware
// ============================================

/**
 * Verify JWT token from Authorization header.
 * Attaches decoded user to req.user on success.
 */
const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Authentication required. No token provided.', 401, 'AUTH_NO_TOKEN');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Token expired. Please log in again.', 401, 'AUTH_TOKEN_EXPIRED'));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new AppError('Invalid token.', 401, 'AUTH_INVALID_TOKEN'));
    }
    next(error);
  }
};

/**
 * Role-based authorization middleware factory.
 * @param  {...string} roles - Allowed roles
 * @returns {Function} Express middleware
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401, 'AUTH_REQUIRED'));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError('Insufficient permissions for this action.', 403, 'AUTH_FORBIDDEN')
      );
    }

    next();
  };
};

module.exports = { authenticate, authorize };
