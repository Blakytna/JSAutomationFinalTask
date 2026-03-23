class ProductsPage {
  get title() {
    return $('.title');
  }

  get shoppingCartLink() {
    return $('.shopping_cart_link');
  }

  get shoppingCartBadge() {
    return $('.shopping_cart_badge');
  }

  async isPageOpened() {
    await expect(this.title).toBeDisplayed();
    await expect(this.title).toHaveText('Products');
  }

  async addToCart(productName) {
    const products = await $$('.inventory_item');

    for (const product of products) {
      const name = await product.$('.inventory_item_name').getText();

      if (name === productName) {
        const button = await product.$('button');
        await button.click();
        break;
      }
    }
  }

  async checkItemsQtyInCartIcon(expectedQtyStr) {
    await expect(this.shoppingCartBadge).toHaveText(expectedQtyStr);
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }
}

module.exports = ProductsPage;
