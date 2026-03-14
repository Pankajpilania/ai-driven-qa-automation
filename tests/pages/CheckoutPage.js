class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstName = '#first-name';
    this.lastName = '#last-name';
    this.postal = '#postal-code';
    this.continueBtn = '#continue';
    this.finishBtn = '#finish';
    this.successMsg = '.complete-header';
  }

  async fillCheckout() {
    await this.page.fill(this.firstName, 'John');
    await this.page.fill(this.lastName, 'Doe');
    await this.page.fill(this.postal, '12345');
  }

  async continueCheckout() {
    await this.page.click(this.continueBtn);
  }

  async finishOrder() {
    await this.page.click(this.finishBtn);
  }

  async getSuccessMessage() {
    return await this.page.textContent(this.successMsg);
  }
}

module.exports = CheckoutPage;

