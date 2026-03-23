class CartPage {
  get title() {
    return $('.title');
  }

  get cartItems() {
    return $$('.cart_item');
  }

  get checkoutButton() {
    return $('#checkout');
  }

  async isPageOpened() {
    await expect(this.title).toBeDisplayed();
    await expect(this.title).toHaveText('Your Cart');
  }

  async getProductNamesAndQty() {
    const items = await this.cartItems;
    const namesAndQty = [];

    for (const item of items) {
      namesAndQty.push([
        await item.$('.inventory_item_name').getText(),
        await item.$('.cart_quantity').getText(),
      ]);
    }

    return namesAndQty;
  }
  async isProductInCart(productNameAndQtyArray) {
    const namesAndQty = await this.getProductNamesAndQty();
    return namesAndQty.includes(productNameAndQtyArray);
  }

  async howManyProductInCart(expectedQtyNum) {
    const namesAndQty = await this.getProductNamesAndQty();
    await expect(namesAndQty.length).toEqual(expectedQtyNum);
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;
