const CartPage = require('../po/pages/cart.page');
const CheckoutPage = require('../po/pages/checkout.page');
const CheckoutCompletePage = require('../po/pages/checkoutComplete.page');
const CheckoutOverviewPage = require('../po/pages/checkoutOverview.page');
const ProductsPage = require('../po/pages/products.page');
const LoginPage = require('../po/pages/login.page');

const { getTestData } = require('./testData');

describe('E2E Scenarios', () => {
  const loginPage = new LoginPage();
  const productsPage = new ProductsPage();
  const cartPage = new CartPage();
  const checkoutPage = new CheckoutPage();
  const checkoutOverviewPage = new CheckoutOverviewPage();
  const checkoutCompletePage = new CheckoutCompletePage();

  it('check checkout e2e', async () => {
    await loginPage.open();
    await loginPage.isPageOpened();
    await loginPage.login(
      getTestData('E2EScenariosUsername'),
      getTestData('E2EScenariosPassword'),
    );
    await productsPage.isPageOpened();
    await productsPage.addToCart(getTestData('E2EScenariosItemNameToAdd'));
    await productsPage.checkItemsQtyInCartIcon('1');
    await productsPage.goToCart();
    await cartPage.isPageOpened();
    await cartPage.howManyProductInCart(1);
    await cartPage.isProductInCart([
      getTestData('E2EScenariosItemNameToAdd'),
      '1',
    ]);
    await cartPage.checkout();
    await checkoutPage.isPageOpened();
    await checkoutPage.fillCheckoutInformation(
      getTestData('E2EScenariosFirstName'),
      getTestData('E2EScenariosLastName'),
      getTestData('E2EScenariosPostalCode'),
    );
    await checkoutPage.clickContinue();
    await checkoutOverviewPage.isPageOpened();
    await checkoutOverviewPage.clickFinishButton();
    await checkoutCompletePage.isPageOpened();
    await checkoutCompletePage.checkCompleteHeader();
  });
});
