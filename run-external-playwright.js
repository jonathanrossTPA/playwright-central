// run-external-playwright.js
// Usage: node run-external-playwright.js <path-to-tests> [additional-playwright-args]


const { spawn } = require('child_process');
const path = require('path');
const { logToDatadog } = require('./datadog-logger');

const args = process.argv.slice(2);
if (args.length === 0) {
  logToDatadog('Usage: node run-external-playwright.js <path-to-tests> [additional-playwright-args]', 'error');
  process.exit(1);
}

const testDir = path.resolve(args[0]);
const extraArgs = args.slice(1);

const playwrightTest = path.resolve(
  __dirname,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'playwright.cmd' : 'playwright'
);

logToDatadog(`Starting Playwright tests in: ${testDir}`);

const child = spawn(playwrightTest, ['test', testDir, ...extraArgs], {
  stdio: 'inherit',
  shell: true,
});

child.on('exit', (code) => {
  if (code === 0) {
    logToDatadog('Playwright tests completed successfully.', 'info');
  } else {
    logToDatadog(`Playwright tests failed with exit code ${code}.`, 'error');
  }
  process.exit(code);
});

child.on('error', (err) => {
  logToDatadog(`Failed to start Playwright: ${err.message}`, 'error');
  process.exit(1);
});
