# Getting Started with Playwright Demo (JavaScript)

## Prerequisites

Before you begin, ensure you have the following installed:

### 1. Node.js
Download and install Node.js (version 14 or higher) from: https://nodejs.org/

Verify installation:
```bash
node --version
npm --version
```

### 2. Git (Optional but recommended)
For version control: https://git-scm.com/

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd C:\Users\pilan\Desktop\Playwright_Demo
```

### Step 2: Install Dependencies
```bash
npm install
```

This will:
- Download all required packages listed in package.json
- Create node_modules folder
- Generate package-lock.json

Installation should complete with "0 vulnerabilities" message.

### Step 3: Install Playwright Browsers
```bash
npx playwright install
```

This downloads the browsers needed for testing (Chromium, Firefox, WebKit if configured).

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests with Browser Visible
```bash
npm run test:headed
```

### Run Specific Test File
```bash
npx playwright test tests/LoginTest.spec.js
npx playwright test tests/AddToCartTest.spec.js
npx playwright test tests/CheckoutTest.spec.js
```

### Run Tests with Debugging
```bash
npm run test:debug
```

### View HTML Report
```bash
npx playwright show-report
```

## File Organization

```
tests/
├── pages/                    # Page Object Models
│   ├── LoginPage.js         # Login operations
│   ├── InventoryPage.js     # Product operations
│   ├── CartPage.js          # Shopping cart operations
│   └── CheckoutPage.js      # Checkout operations
│
├── utils/                   # Utilities and test data
│   └── TestData.js         # Centralized test data
│
├── LoginTest.spec.js        # Login functionality tests
├── AddToCartTest.spec.js    # Add to cart tests
└── CheckoutTest.spec.js     # Checkout flow tests
```

## Understanding the Tests

### LoginTest.spec.js
Tests the login functionality:
1. Navigate to SauceDemo
2. Enter credentials (standard_user / secret_sauce)
3. Click login button
4. Verify you're logged in (page title should be "Products")

### AddToCartTest.spec.js
Tests adding items to cart:
1. Login to the application
2. Add "Sauce Labs Backpack" to cart
3. Open the shopping cart
4. Verify the product is in the cart with correct name

### CheckoutTest.spec.js
Tests the complete checkout flow:
1. Login to the application
2. Add product to cart
3. Proceed to checkout
4. Fill checkout form (Name: John Doe, Postal: 12345)
5. Complete the order
6. Verify success message appears

## Configuration

### playwright.config.js
Main configuration file for Playwright:

```javascript
{
  testDir: './tests',           // Where test files are located
  testMatch: '**/*.spec.js',    // Test file pattern
  headless: false,              // Show browser during tests
  screenshot: 'only-on-failure',// Take screenshots on failures
  trace: 'on-first-retry',      // Record traces for debugging
  reporter: ['html', 'list']    // Generate reports
}
```

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm test` | Run all tests |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:debug` | Debug tests |
| `npx playwright test --ui` | Run tests in UI mode |
| `npx playwright test --debug` | Debug specific test |
| `npx playwright show-report` | View HTML report |

## Troubleshooting

### Issue: "Cannot find module 'playwright'"
**Solution**: Run `npm install`

### Issue: Tests fail to connect to website
**Solution**: Check internet connection and verify saucedemo.com is accessible

### Issue: Browser doesn't start
**Solution**: 
- Reinstall browsers: `npx playwright install`
- Check headless setting in playwright.config.js

### Issue: Tests timeout
**Solution**:
- Increase timeout in playwright.config.js
- Check system performance
- Verify network speed

## Page Object Pattern

The project uses the Page Object Model design pattern for maintainability:

```javascript
// Example: LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(user, pass) {
    await this.page.fill('#user-name', user);
    await this.page.fill('#password', pass);
    await this.page.click('#login-button');
  }
}

module.exports = LoginPage;
```

Benefits:
- Easy to maintain and update selectors
- Reusable across multiple tests
- Clear separation of concerns
- Easy to add new page interactions

## Test Data Management

All test data is centralized in `tests/utils/TestData.js`:

```javascript
const testData = {
  validUser: 'standard_user',
  validPassword: 'secret_sauce',
  baseUrl: 'https://www.saucedemo.com/',
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
  successMessage: 'Thank you for your order'
};
```

Update test data here to use different values across all tests.

## Next Steps

1. ✅ Run tests to verify setup: `npm test`
2. 📖 Review test files to understand structure
3. 🔧 Modify selectors in page objects if website changes
4. ➕ Add new tests following the existing pattern
5. 📊 Check HTML reports for detailed results

## Resources

- Playwright Documentation: https://playwright.dev/
- Playwright Test Guide: https://playwright.dev/docs/intro
- SauceDemo (Test Site): https://www.saucedemo.com/
- Node.js Documentation: https://nodejs.org/en/docs/

---

**Last Updated**: March 14, 2026
**Status**: ✅ All Tests Passing

