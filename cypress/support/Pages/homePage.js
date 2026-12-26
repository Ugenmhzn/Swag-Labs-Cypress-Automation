class homePage {
  pageTitle() {
    return cy.get('[data-test="title"]');
  }

  productCards() {
    return cy.get('[data-test="inventory-item"]');
  }

  productImage(card) {
    return cy.wrap(card).find("img.inventory_item_img");
  }

  productTitle(card) {
    return cy.wrap(card).find('[data-test="inventory-item-name"]');
  }

  productDescription(card) {
    return cy.wrap(card).find('[data-test="inventory-item-desc"]');
  }

  productPrice(card) {
    return cy.wrap(card).find('[data-test="inventory-item-price"]');
  }

  addToCartButton(card) {
    return cy.wrap(card).find("button");
  }

  verifyAllProductsComplete(expectedCount = 6) {
    this.productCards().should("have.length", expectedCount);
    this.productCards().each(($card) => {
      this.productImage($card).should("be.visible");
      this.productTitle($card).should("be.visible").and("not.be.empty");
      this.productDescription($card).should("be.visible").and("not.be.empty");
      this.productPrice($card).should("be.visible").and("contain.text", "$");
      this.addToCartButton($card)
        .should("be.visible")
        .and("have.text", "Add to cart");
    });
  }
}

module.exports = homePage;