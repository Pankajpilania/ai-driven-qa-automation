package pages;

import com.microsoft.playwright.Page;

public class CheckoutPage {

    Page page;

    public CheckoutPage(Page page){
        this.page=page;
    }

    String firstName="#first-name";
    String lastName="#last-name";
    String postal="#postal-code";
    String continueBtn="#continue";
    String finishBtn="#finish";
    String successMsg=".complete-header";

    public void fillCheckout(){

        page.fill(firstName,"John");
        page.fill(lastName,"Doe");
        page.fill(postal,"12345");

    }

    public void continueCheckout(){

        page.click(continueBtn);

    }

    public void finishOrder(){

        page.click(finishBtn);

    }

    public String getSuccessMessage(){

        return page.textContent(successMsg);

    }

}