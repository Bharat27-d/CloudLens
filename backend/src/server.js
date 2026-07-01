require('dotenv').config();
const app = require('./app');
const logger = require('./utils/logger');
const { testConnection } = require('./config/db');

// ============================================
// CloudWise - Server Entry Point
// ============================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Test database connection
  const dbConnected = await testConnection();
  
  if (!dbConnected) {
    logger.warn('Starting server without database connection.');
    logger.warn('Run "npm run db:init" after configuring your PostgreSQL database.');
  }

  // Start HTTP server
  const server = app.listen(PORT, () => {
    logger.success('═══════════════════════════════════════════');
    logger.success(`  CloudWise API Server`);
    logger.success(`  Environment : ${process.env.NODE_ENV || 'development'}`);
    logger.success(`  Port        : ${PORT}`);
    logger.success(`  Database    : ${dbConnected ? 'Connected' : 'Disconnected'}`);
    logger.success('═══════════════════════════════════════════');
  });

  // Graceful shutdown
  const shutdown = (signal) => {
    logger.info(`${signal} received. Shutting down gracefully...`);
    server.close(() => {
      logger.info('HTTP server closed.');
      process.exit(0);
    });

    // Force shutdown after 10 seconds
    setTimeout(() => {
      logger.error('Forced shutdown after timeout.');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));

  // Handle unhandled rejections & exceptions
  process.on('unhandledRejection', (reason) => {
    logger.error('Unhandled Rejection:', reason);
  });

  process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception:', error.message);
    process.exit(1);
  });
};

startServer();
