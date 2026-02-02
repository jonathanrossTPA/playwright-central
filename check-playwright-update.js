// check-playwright-update.js
// Node.js script to check for new Playwright versions and prompt user to update

const { execSync } = require('child_process');
const readline = require('readline');
const https = require('https');

function getCurrentVersion() {
  try {
    const pkg = require('./package.json');
    return (
      (pkg.devDependencies && pkg.devDependencies.playwright) ||
      (pkg.dependencies && pkg.dependencies.playwright) ||
      null
    );
  } catch (e) {
    return null;
  }
}

function getLatestVersion(callback) {
  https.get('https://registry.npmjs.org/playwright/latest', (res) => {
    let data = '';
    res.on('data', (chunk) => (data += chunk));
    res.on('end', () => {
      try {
        const json = JSON.parse(data);
        callback(json.version);
      } catch (e) {
        callback(null);
      }
    });
  }).on('error', () => callback(null));
}

function promptUser(question, callback) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  rl.question(question, (answer) => {
    rl.close();
    callback(answer.trim().toLowerCase());
  });
}

function updatePlaywright() {
  try {
    execSync('npm install -D playwright', { stdio: 'inherit' });
    console.log('Playwright updated successfully.');
  } catch (e) {
    console.error('Failed to update Playwright.');
  }
}

function main() {
  const current = getCurrentVersion();
  if (!current) {
    console.log('Playwright is not installed in this project.');
    return;
  }
  getLatestVersion((latest) => {
    if (!latest) {
      console.log('Could not fetch latest Playwright version.');
      return;
    }
    if (current.replace(/^[^\d]*/, '') === latest) {
      console.log(`You are using the latest Playwright version (${latest}).`);
    } else {
      console.log(`Current Playwright version: ${current}`);
      console.log(`Latest Playwright version: ${latest}`);
      promptUser('Do you want to update to the latest version? (y/N): ', (answer) => {
        if (answer === 'y' || answer === 'yes') {
          updatePlaywright();
        } else {
          console.log('Update cancelled.');
        }
      });
    }
  });
}

main();
