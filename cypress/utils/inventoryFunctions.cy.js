export function addproductsToCart(productName) {
  cy.contains('[data-test="inventory-item"]', productName)
    .find("button")
    .should("have.text", "Add to cart")
    .click();
}

export function removeproductsFromCart(productName) {
  cy.contains('[data-test="inventory-item"]', productName)
    .find("button")
    .should("have.text", "Remove")
    .click();
}

export function verifyCart(count) {
  if (count === 0) {
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
    return;
  }

  cy.get('[data-test="shopping-cart-badge"]').should("have.text", String(count));
}
