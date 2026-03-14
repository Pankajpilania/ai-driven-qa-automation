const { chromium } = require('playwright');

class BaseTest {
  async setup() {
    this.playwright = await chromium.launch({ headless: false });
    this.browser = await this.playwright.launch({ headless: false });
    this.page = await this.browser.newPage();
  }

  async tearDown() {
    await this.browser.close();
    await this.playwright.close();
  }
}

module.exports = BaseTest;

