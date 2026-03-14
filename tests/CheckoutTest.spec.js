const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const InventoryPage = require('./pages/InventoryPage');
const CartPage = require('./pages/CartPage');
const CheckoutPage = require('./pages/CheckoutPage');
const testData = require('./utils/TestData');

test('Checkout Test', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.navigate();
  await login.login(testData.validUser, testData.validPassword);

  await inventory.addBackpack();
  await inventory.openCart();

  await cart.clickCheckout();

  await checkout.fillCheckout();
  await checkout.continueCheckout();
  await checkout.finishOrder();

  const successMessage = await checkout.getSuccessMessage();
  expect(successMessage).toContain(testData.successMessage);
});

