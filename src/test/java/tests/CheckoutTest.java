package tests;

import base.BaseTest;
import org.junit.jupiter.api.Test;
import pages.CartPage;
import pages.CheckoutPage;
import pages.InventoryPage;
import pages.LoginPage;

import static org.junit.jupiter.api.Assertions.assertTrue;

public class CheckoutTest extends BaseTest {



@Test
void checkoutTest(){

    LoginPage login=new LoginPage(page);
    InventoryPage inventory=new InventoryPage(page);
    CartPage cart=new CartPage(page);
    CheckoutPage checkout=new CheckoutPage(page);

    login.navigate();
    login.login("standard_user","secret_sauce");

    inventory.addBackpack();
    inventory.openCart();

    cart.clickCheckout();

    checkout.fillCheckout();
    checkout.continueCheckout();
    checkout.finishOrder();

    assertTrue(checkout.getSuccessMessage().contains("Thank you for your order"));

} }