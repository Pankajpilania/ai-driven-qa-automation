package pages;

import com.microsoft.playwright.Page;

public class CartPage {

    Page page;

    public CartPage(Page page){
        this.page=page;
    }

    String itemName=".inventory_item_name";
    String checkoutButton="#checkout";

    public String getItemName(){

        return page.textContent(itemName);

    }

    public void clickCheckout(){

        page.click(checkoutButton);

    }

}