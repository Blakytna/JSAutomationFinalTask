class CheckoutCompletePage {
  get title() {
    return $('.title');
  }

  get completeHeader() {
    return $('.complete-header');
  }

  async isPageOpened() {
    await expect(this.title).toBeDisplayed();
    await expect(this.title).toHaveText('Checkout: Complete!');
  }

  async checkCompleteHeader() {
    await expect(this.completeHeader).toBeDisplayed();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}

module.exports = CheckoutCompletePage;
