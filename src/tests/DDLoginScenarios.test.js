const ProductsPage = require('../po/pages/products.page');
const LoginPage = require('../po/pages/login.page');

const { getTestData } = require('./testData');

describe('Login tests', () => {
  const loginPage = new LoginPage();
  const productsPage = new ProductsPage();

  beforeEach(async () => {
    await loginPage.open();
  });

  getTestData('DDLoginUsers').forEach((user) => {
    it(`should login with ${user.username}`, async () => {
      await loginPage.login(user.username, user.password);

      if (user.shouldPass) {
        productsPage.isPageOpened();
      } else {
        await loginPage.checkErrorMessage(user.errorMessage);
      }
    });
  });
});
