package tests;

import base.BaseTest;
import pages.LoginPage;
import pages.InventoryPage;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class LoginTest extends BaseTest {

    @Test
    void validLoginTest() {

        LoginPage login = new LoginPage(page);
        InventoryPage inventory = new InventoryPage(page);

        login.navigate();
        login.login("standard_user","secret_sauce");

        assertEquals("Products", inventory.getPageTitle());

    }

}