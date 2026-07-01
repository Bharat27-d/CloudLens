const { Pool } = require('pg');
const logger = require('../utils/logger');

// ============================================
// PostgreSQL Connection Pool Configuration
// ============================================

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  database: process.env.DB_NAME || 'cloudwise',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  
  // Connection Pool Settings
  max: 20,                          // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,         // Close idle clients after 30 seconds
  connectionTimeoutMillis: 5000,    // Return error after 5 seconds if no connection
});

// Log pool events
pool.on('connect', () => {
  logger.info('New client connected to PostgreSQL pool');
});

pool.on('error', (err) => {
  logger.error('Unexpected error on idle PostgreSQL client:', err.message);
  process.exit(-1);
});

/**
 * Execute a parameterized query against the database.
 * @param {string} text - SQL query string
 * @param {Array} params - Query parameters
 * @returns {Promise<object>} Query result
 */
const query = async (text, params) => {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.info(`Query executed in ${duration}ms | Rows: ${result.rowCount}`);
    return result;
  } catch (error) {
    logger.error(`Query failed: ${error.message}`);
    throw error;
  }
};

/**
 * Get a client from the pool for transactions.
 * @returns {Promise<object>} Pool client
 */
const getClient = async () => {
  const client = await pool.connect();
  return client;
};

/**
 * Test the database connection.
 * @returns {Promise<boolean>} True if connection is successful
 */
const testConnection = async () => {
  try {
    const result = await pool.query('SELECT NOW() AS current_time');
    logger.info(`Database connected successfully at ${result.rows[0].current_time}`);
    return true;
  } catch (error) {
    logger.error(`Database connection failed: ${error.message}`);
    return false;
  }
};

module.exports = {
  pool,
  query,
  getClient,
  testConnection,
};
