const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const InventoryPage = require('./pages/InventoryPage');
const testData = require('./utils/TestData');

test('Valid Login Test', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);

  await login.navigate();
  await login.login(testData.validUser, testData.validPassword);

  const pageTitle = await inventory.getPageTitle();
  expect(pageTitle).toBe('Products');
});

