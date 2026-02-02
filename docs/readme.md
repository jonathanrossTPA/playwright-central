# Playwright Centralized Test Runner

This repository provides a shared Playwright installation and utilities for managing Playwright updates and running tests from other repositories without requiring Playwright to be installed in each one.

## Setup

1. **Install dependencies**
    - Bash:
       ```sh
       npm install
       ```
    - PowerShell:
       ```powershell
       npm install
       ```

2. **Initialize Playwright (if needed)**
    - Bash:
       ```sh
       npx playwright install
       ```
    - PowerShell:
       ```powershell
       npx playwright install
       ```

## Automated Playwright Update Check

- The script `check-playwright-update.js` checks for the latest Playwright version on NPM and prompts you to update if a newer version is available.
- This script is scheduled to run daily at 10 AM using Windows Task Scheduler via the `schedule-playwright-update.ps1` script.
- To manually check for updates, run:
   - Bash:
      ```sh
      node check-playwright-update.js
      ```
   - PowerShell:
      ```powershell
      node check-playwright-update.js
      ```

## Using This Repo to Run Playwright Tests from Another Repository

You can use this repository's Playwright installation to run tests from any other repo, avoiding the need to install Playwright in each project.

### Steps:
1. **Clone this repository** (if not already done).
2. **From the other repository**, run the following command:
    - Bash:
       ```sh
       node /path/to/this/playwright-repo/run-external-playwright.js /path/to/other/repo/tests
       ```
    - PowerShell:
       ```powershell
       node C:\path\to\this\playwright-repo\run-external-playwright.js C:\path\to\other\repo\tests
       ```
    - Replace the paths with the actual locations on your system.
    - You can pass additional Playwright CLI arguments after the test directory if needed.


### Example:
   - Bash:
      ```sh
      node /mnt/c/Users/JonathanRoss/Downloads/playwright/run-external-playwright.js /mnt/c/Users/JonathanRoss/Downloads/other-repo/tests
      ```
   - PowerShell:
      ```powershell
      node C:\Users\JonathanRoss\Downloads\playwright\run-external-playwright.js C:\Users\JonathanRoss\Downloads\other-repo\tests
      ```

This will run the Playwright tests in the specified directory using the Playwright installation from this repository.

---

For any issues or questions, please open an issue or contact the maintainer.
