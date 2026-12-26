class cartPage {
  cartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }

  cartLink() {
    return cy.get('[data-test="shopping-cart-link"]');
  }

  addItemByName(itemName) {
    const slug = itemName.toLowerCase().replace(/\s+/g, "-");
    cy.get(`[data-test="add-to-cart"]`).click();
  }

  removeItemByName(itemName) {
    const slug = itemName.toLowerCase().replace(/\s+/g, "-");
    cy.get(`[data-test="remove"]`).click();
  }

  openCart() {
    this.cartLink().click();
  }
}

module.exports = cartPage;