const logger = require('../utils/logger');

// ============================================
// CloudWise - Error Handling Middleware
// ============================================

/**
 * Handle 404 - Route Not Found
 */
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  error.code = 'ROUTE_NOT_FOUND';
  next(error);
};

/**
 * Global Error Handler
 * Catches all errors passed via next(error)
 */
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  // Log the error
  if (statusCode >= 500) {
    logger.error(`[${statusCode}] ${err.message}`);
    if (!isProduction) {
      logger.error(err.stack);
    }
  } else {
    logger.warn(`[${statusCode}] ${err.message}`);
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      message: isProduction && statusCode === 500
        ? 'Internal Server Error'
        : err.message,
      code: err.code || 'INTERNAL_ERROR',
      ...(! isProduction && { stack: err.stack }),
    },
  });
};

module.exports = { notFound, errorHandler };
