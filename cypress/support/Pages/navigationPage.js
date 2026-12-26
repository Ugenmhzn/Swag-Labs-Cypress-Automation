class navigationPage {
  sortDropdown() {
    return cy.get('[data-test="product-sort-container"]');
  }

  itemNames() {
    return cy.get('[data-test="inventory-item-name"]');
  }

  itemPrices() {
    return cy.get('[data-test="inventory-item-price"]');
  }

  sortBy(option) {
    this.sortDropdown().select(option);
  }

  firstItemName() {
    return this.itemNames().first();
  }

  firstItemPrice() {
    return this.itemPrices().first();
  }
}

module.exports = navigationPage;