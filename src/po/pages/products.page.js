class ProductsPage {
  get title() {
    return $('.title');
  }

  get shopingCartLink() {
    return $('.shopping_cart_link');
  }

  get shopingCartBage() {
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
    await expect(this.shopingCartBage).toHaveText(expectedQtyStr);
  }

  async goToCart() {
    await this.shopingCartLink.click();
  }
}

module.exports = ProductsPage;
