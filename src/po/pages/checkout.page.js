class CheckoutPage {
  get title() {
    return $('.title');
  }

  get firstNameInput() {
    return $('#first-name');
  }

  get lastNameInput() {
    return $('#last-name');
  }

  get postalCodeInput() {
    return $('#postal-code');
  }

  get continueInput() {
    return $('#continue');
  }

  async isPageOpened() {
    await expect(this.title).toBeDisplayed();
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  async fillCheckoutInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.setValue(firstName);
    await this.lastNameInput.setValue(lastName);
    await this.postalCodeInput.setValue(postalCode);
  }

  async clickContinue() {
    await this.continueInput.click();
  }
}

module.exports = CheckoutPage;
