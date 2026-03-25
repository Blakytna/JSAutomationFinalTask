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


# Task description

## End-to-End" Flow
Focus: Happy path execution and checkout logic.
Launch URL: [https://www.saucedemo.com/](https://www.saucedemo.com/

## UC-1 Checkout Flow:
1. Login with standard_user.
2. Add a specific product to the cart (parametrize the product name, e.g., "Sauce Labs Backpack").
3. Navigate to the Cart and validate the item is present.
4. Proceed to Checkout.
5. Fill in the Information form (First Name, Last Name, Zip).
6. Complete the checkout and validate the success message: "Thank you for your order!".

## UC-2 Data Driven Login:
Use a Data Provider to test login with:
1. standard_user (Should pass).
2. locked_out_user (Should fail with specific error message).

## Technical Requirements:
* Tool: WebDriverIO.
* Browsers: Chrome, Edge (Run in Parallel).
* Pattern: Page Object Model (POM).
* Locators: CSS Selectors.
* Reporting: Generate an Allure Report (or similar HTML report) for the test run.
* Documentation: Add a README.md explaining how to run the tests and generate the report.
