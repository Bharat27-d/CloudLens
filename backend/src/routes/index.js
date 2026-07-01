const express = require('express');
const router = express.Router();

// ============================================
// CloudWise - API Route Aggregator
// ============================================

// Import route modules
const healthRoutes = require('./health');

// Mount routes
router.use('/health', healthRoutes);

// Future route mounts:
// router.use('/auth', authRoutes);
// router.use('/users', userRoutes);
// router.use('/resources', resourceRoutes);

module.exports = router;
