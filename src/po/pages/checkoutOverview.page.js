class CheckoutOverviewPage {
  get title() {
    return $('.title');
  }

  get finishButton() {
    return $('#finish');
  }

  async isPageOpened() {
    await expect(this.title).toBeDisplayed();
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  async clickFinishButton() {
    await this.finishButton.click();
  }
}

module.exports = CheckoutOverviewPage;
