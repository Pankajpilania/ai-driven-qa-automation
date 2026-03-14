const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const InventoryPage = require('./pages/InventoryPage');
const CartPage = require('./pages/CartPage');
const testData = require('./utils/TestData');

test('Add Product to Cart', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.navigate();
  await login.login(testData.validUser, testData.validPassword);

  await inventory.addBackpack();
  await inventory.openCart();

  const itemName = await cart.getItemName();
  expect(itemName).toBe(testData.backpackProduct);
});

