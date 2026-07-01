const express = require('express');
const router = express.Router();

// ============================================
// CloudWise - Health Check Route
// ============================================

/**
 * GET /api/health
 * Returns server health status and uptime
 */
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'healthy',
      service: 'CloudWise API',
      version: '1.0.0',
      uptime: `${Math.floor(process.uptime())}s`,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
    },
  });
});

module.exports = router;
