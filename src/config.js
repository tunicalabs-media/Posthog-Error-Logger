const { debug } = require('console');
const os = require('os');

function resolveConfig(options = {}) {
  const config = {
    apiKey: options.apiKey || process.env.POSTHOG_API_KEY, // being used in configs right now
    host: options.host || process.env.POSTHOG_HOST || 'https://app.posthog.com', // being used in configs right now
    projectName: options.projectName || process.env.POSTHOG_PROJECT,
    environment: options.environment || process.env.POSTHOG_ENV || process.env.NODE_ENV,
    version: options.version || process.env.POSTHOG_VERSION,
    debug: options.debug || process.env.POSTHOG_DEBUG === 'true',
    userId: options.userId || null,
  };

  if (!config.apiKey) {
    console.warn('[PostHog Logger] Missing API Key');
  }

  const meta = {
    project: config.projectName,
    environment: config.environment,
    debug: config.debug,
    version: config.version,
    hostname: config.userId || 'System',
    pid: process.pid,
    node_version: process.version,
  };

  return { config, meta };
}

module.exports = { resolveConfig };