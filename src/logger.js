const { PostHog } = require('posthog-node');
const { normalizeError } = require('./utils');

let client = null;

function createClient(apiKey, host) {
  return new PostHog(apiKey, { host });
}

async function captureError(client, error, meta, extra = {}, debug = false) {
  if (!client) return;

  console.log(error, '[PostHog Logger] Capturing error');

  const err = normalizeError(error);

  if (debug) {
    console.log('[PostHog Logger] Capturing:', err.message);
  }

  client.captureException(
    err,
    meta.hostname, // ✅ correct distinctId
        {
            ...meta,
            ...extra,
        }
  );

  await client.flush();
}

async function shutdown(client) {
  if (!client) return;
  try {
    await client.shutdown();
  } catch (e) {
    // silent
  }
}

module.exports = {
  createClient,
  captureError,
  shutdown,
};