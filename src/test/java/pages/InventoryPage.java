package pages;

import com.microsoft.playwright.Page;

public class InventoryPage {

    Page page;

    public InventoryPage(Page page){
        this.page = page;
    }

    String productTitle=".title";
    String backpack="#add-to-cart-sauce-labs-backpack";
    String cartIcon=".shopping_cart_link";

    public String getPageTitle(){
        return page.textContent(productTitle);
    }

    public void addBackpack(){

        page.click(backpack);

    }

    public void openCart(){

        page.click(cartIcon);

    }

}