// datadog-logger.js
// Simple Datadog logging utility for Playwright runner

const { DatadogLogs } = require('@datadog/browser-logs');
const fs = require('fs');
const path = require('path');

// Configure these with your Datadog settings
const DATADOG_API_KEY = process.env.DATADOG_API_KEY || '';
const LOG_FILE = path.resolve(__dirname, 'playwright-run.log');

function logToFile(message) {
  const timestamp = new Date().toISOString();
  fs.appendFileSync(LOG_FILE, `[${timestamp}] ${message}\n`);
}

function logToDatadog(message, status = 'info') {
  // Placeholder: Replace with actual Datadog API call or use a Node.js Datadog logging library
  // For now, just log to file and console
  logToFile(`[${status.toUpperCase()}] ${message}`);
  console[status === 'error' ? 'error' : 'log'](message);
}

module.exports = { logToDatadog };
