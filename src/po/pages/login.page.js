class LoginPage {
  get loginContainer() {
    return $('.login_container');
  }

  get usernameInput() {
    return $('#user-name');
  }

  get passwordInput() {
    return $('#password');
  }

  get loginButton() {
    return $('#login-button');
  }

  get errorMessage() {
    return $('.error-message-container');
  }

  async open() {
    await browser.url('/', 'complete');
  }

  async isPageOpened() {
    await expect(this.loginContainer).toBeDisplayed();
  }

  async login(username, password) {
    await this.usernameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.loginButton.click();
  }

  async checkErrorMessage(errorMessage) {
    await expect(this.errorMessage).toBeDisplayed();
    await expect(this.errorMessage).toHaveText(errorMessage);
  }
}

module.exports = LoginPage;
