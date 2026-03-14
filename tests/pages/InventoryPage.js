class InventoryPage {
  constructor(page) {
    this.page = page;
    this.productTitle = '.title';
    this.backpack = '#add-to-cart-sauce-labs-backpack';
    this.cartIcon = '.shopping_cart_link';
  }

  async getPageTitle() {
    return await this.page.textContent(this.productTitle);
  }

  async addBackpack() {
    await this.page.click(this.backpack);
  }

  async openCart() {
    await this.page.click(this.cartIcon);
  }
}

module.exports = InventoryPage;

