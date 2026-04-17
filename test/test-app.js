require('dotenv').config();
const logger = require('../src');

logger.init({
  apiKey: process.env.POSTHOG_API_KEY,
  projectName: 'test-project',
  host: process.env.POSTHOG_HOST,
  environment: 'dev',
  debug: true,
  userId: null,
});

// manual error
setTimeout(async () => {
  await logger.captureError(new Error('Manual test error'));
}, 500);

// unhandled rejection
Promise.reject('Test rejection');

// delay crash to allow events
setTimeout(() => {
  throw new Error('Test crash');
}, 4000);

// keep process alive
setTimeout(() => {
  console.log('Process alive...');
}, 10000);