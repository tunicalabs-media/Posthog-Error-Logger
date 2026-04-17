const { resolveConfig } = require('./config');
const { createClient, captureError } = require('./logger');
const { attachHandlers } = require('./handlers');

let initialized = false;
let client = null;
let meta = null;
let debug = false;

function init(options = {}) {
  console.log('here we go');
  if (initialized) {
    if (debug) console.log('[PostHog Logger] Already initialized');
    return;
  }

  const resolved = resolveConfig(options);
  const config = resolved.config;

  meta = resolved.meta;
  debug = config.debug;

  if (!config.apiKey) {
    console.warn('[PostHog Logger] Initialization skipped (no API key)');
    return;
  }
  if (!config.host){
    console.warn('[PostHog Logger] Initialization skipped (no Host value)');
    return;
  }

  client = createClient(config.apiKey, config.host);

  attachHandlers(client, meta, debug);

  initialized = true;

  if (debug) {
    console.log('[PostHog Logger] Initialized');
  }
}

async function capture(error, extra = {}) {
  if (!client) {
    console.warn('[PostHog Logger] Not initialized');
    return;
  }

  await captureError(client, error, meta, extra, debug);
}

module.exports = {
  init,
  captureError: capture,
};