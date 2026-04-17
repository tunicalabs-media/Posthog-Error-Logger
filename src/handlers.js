const { captureError, shutdown } = require('./logger');

function attachHandlers(client, meta, debug) {
  process.on('uncaughtException', async (error) => {
    await captureError(client, error, meta, { type: 'uncaughtException' }, debug);
  });

  process.on('unhandledRejection', async (reason) => {
    await captureError(
      client,
      reason,
      meta,
      { type: 'unhandledRejection' },
      debug
    );
  });
}

module.exports = { attachHandlers };