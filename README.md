# JS Automation Final Task

This is a final automation project focusing on end-to-end testing for the [SauceDemo](https://www.saucedemo.com/) web application.

# Tech Stack
* **Language:** JavaScript (Node.js)
* **Framework:** WebdriverIO
* **Browsers:** Chrome, Edge (Run in Parallel)
* **Reporter:** Allure
* **Pattern:** Page Object Model (POM)
* **Code Quality:** ESLint + Prettier
* **Automation Hooks:** Husky + lint-staged

# Setup & Installation

1. Clone the repository:
```
git clone Blakytna/JSAutomationFinalTask
cd JSAutomationFinalTask
```

2. Install dependencies:

`npm install`

3. Run all tests:

`npm run wdio`

4. Generate Allure report

`npm run report:generate`

5. Open Allure report

`npm run report:open`

# Code Quality & Standards
To ensure high code quality, this project uses automated checks:
ESLint: Performs static analysis to catch logical errors and enforce best practices.
Prettier: Automatically formats code to maintain a consistent style.
Husky: Prevents committing "broken" or unformatted code by running a pre-commit hook.

# Project Structure
```
src/po — Page Object definitions
src/tests — Test scenarios
src/config — WebdriverIO configuration (wdio.conf.js)
```
