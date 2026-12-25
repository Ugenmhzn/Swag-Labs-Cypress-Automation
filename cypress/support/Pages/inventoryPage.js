class InventoryPage {
  itemList() {
    return cy.get(".inventory_item");
  }

  assertLoaded() {
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  }

  addToCart(productName) {
    this.productItem(productName).find("button").should("have.text", "Add to cart").click();
  }

  removeFromCart(productName) {
    this.productItem(productName).find("button").should("have.text", "Remove").click();
  }

  verifyCartCount(count) {
    if (count === 0) {
      cy.get(".shopping_cart_badge").should("not.exist");
      return;
    }

    cy.get(".shopping_cart_badge").should("have.text", String(count));
  }

  productItem(productName) {
    return cy.contains(".inventory_item", productName);
  }
}

module.exports = InventoryPage;