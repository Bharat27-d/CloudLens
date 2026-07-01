// ============================================
// CloudWise - Logger Utility
// ============================================

const LOG_LEVELS = {
  ERROR: 0,
  WARN: 1,
  INFO: 2,
  DEBUG: 3,
};

const COLORS = {
  RESET: '\x1b[0m',
  RED: '\x1b[31m',
  YELLOW: '\x1b[33m',
  CYAN: '\x1b[36m',
  GRAY: '\x1b[90m',
  GREEN: '\x1b[32m',
  BOLD: '\x1b[1m',
};

const currentLevel = () => {
  const env = process.env.NODE_ENV || 'development';
  if (env === 'production') return LOG_LEVELS.INFO;
  return LOG_LEVELS.DEBUG;
};

const timestamp = () => {
  return new Date().toISOString();
};

const formatMessage = (level, color, ...args) => {
  const ts = `${COLORS.GRAY}[${timestamp()}]${COLORS.RESET}`;
  const tag = `${color}${COLORS.BOLD}[${level}]${COLORS.RESET}`;
  return { ts, tag, args };
};

const logger = {
  error: (...args) => {
    if (currentLevel() >= LOG_LEVELS.ERROR) {
      const { ts, tag } = formatMessage('ERROR', COLORS.RED, ...args);
      console.error(ts, tag, ...args);
    }
  },

  warn: (...args) => {
    if (currentLevel() >= LOG_LEVELS.WARN) {
      const { ts, tag } = formatMessage('WARN', COLORS.YELLOW, ...args);
      console.warn(ts, tag, ...args);
    }
  },

  info: (...args) => {
    if (currentLevel() >= LOG_LEVELS.INFO) {
      const { ts, tag } = formatMessage('INFO', COLORS.CYAN, ...args);
      console.log(ts, tag, ...args);
    }
  },

  debug: (...args) => {
    if (currentLevel() >= LOG_LEVELS.DEBUG) {
      const { ts, tag } = formatMessage('DEBUG', COLORS.GRAY, ...args);
      console.log(ts, tag, ...args);
    }
  },

  success: (...args) => {
    if (currentLevel() >= LOG_LEVELS.INFO) {
      const { ts, tag } = formatMessage('OK', COLORS.GREEN, ...args);
      console.log(ts, tag, ...args);
    }
  },
};

module.exports = logger;
