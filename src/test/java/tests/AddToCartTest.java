package tests;

import base.BaseTest;
import org.junit.jupiter.api.Test;
import pages.CartPage;
import pages.InventoryPage;
import pages.LoginPage;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class AddToCartTest extends BaseTest {

@Test
void addProductToCart(){

    LoginPage login=new LoginPage(page);
    InventoryPage inventory=new InventoryPage(page);
    CartPage cart=new CartPage(page);

    login.navigate();
    login.login("standard_user","secret_sauce");

    inventory.addBackpack();
    inventory.openCart();

    assertEquals("Sauce Labs Backpack",cart.getItemName());

} }