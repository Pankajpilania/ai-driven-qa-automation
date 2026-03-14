class CartPage {
  constructor(page) {
    this.page = page;
    this.itemName = '.inventory_item_name';
    this.checkoutButton = '#checkout';
  }

  async getItemName() {
    return await this.page.textContent(this.itemName);
  }

  async clickCheckout() {
    await this.page.click(this.checkoutButton);
  }
}

module.exports = CartPage;

