# Playwright Demo - JavaScript Edition

This is a converted JavaScript/Node.js version of the Playwright Demo project.

## Project Structure

```
playwright-demo/
├── tests/
│   ├── base/
│   │   └── BaseTest.js
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   ├── utils/
│   │   └── TestData.js
│   ├── LoginTest.spec.js
│   ├── AddToCartTest.spec.js
│   └── CheckoutTest.spec.js
├── playwright.config.js
├── package.json
└── README.md
```

## Installation

1. Install Node.js (version 14 or higher)
2. Install dependencies:

```bash
npm install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (browser window visible):
```bash
npm run test:headed
```

Run specific test file:
```bash
npx playwright test tests/LoginTest.spec.js
```

Run tests in debug mode:
```bash
npm run test:debug
```

## Test Files

1. **LoginTest.spec.js** - Tests valid login functionality
2. **AddToCartTest.spec.js** - Tests adding product to cart
3. **CheckoutTest.spec.js** - Tests complete checkout flow

## Page Objects

- **LoginPage.js** - Handles login operations
- **InventoryPage.js** - Handles inventory/product operations
- **CartPage.js** - Handles shopping cart operations
- **CheckoutPage.js** - Handles checkout operations

## Test Data

Test data is centralized in `tests/utils/TestData.js` including:
- Login credentials
- Product information
- Checkout information
- Expected messages

## Configuration

Playwright configuration is defined in `playwright.config.js` with:
- Browser type: Chromium
- Headed mode enabled (false for headless)
- Screenshot and trace capture on failures
- HTML report generation

