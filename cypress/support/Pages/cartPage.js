class cartPage {
  cartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }

  cartLink() {
    return cy.get('[data-test="shopping-cart-link"]');
  }

  addItemByName(itemName) {
    cy.contains('[data-test="inventory-item"]', itemName)
      .find("button")
      .should("have.text", "Add to cart")
      .click();
  }

  removeItemByName(itemName) {
    cy.contains('[data-test="inventory-item"]', itemName)
      .find("button")
      .should("have.text", "Remove")
      .click();
  }

  openCart() {
    this.cartLink().click();
  }
}

module.exports = cartPage;