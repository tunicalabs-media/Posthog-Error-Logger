# posthog-error-logger

Capture Node.js uncaught errors and send them to PostHog.

## Install

npm install posthog-error-logger

## Usage

```js
const logger = require('posthog-error-logger');

logger.init({
  apiKey: process.env.POSTHOG_API_KEY,
  projectName: 'test-project',
  host: process.env.POSTHOG_HOST,
  environment: 'dev',
  debug: true,
});