export function addproductsToCart(productName) {
    cy.contains("inventory_item_name", productName)
    .contains("Add to cart")
    .click();
  }

  export function removeproductsFromCart(productName) {
    cy.contains("inventory_item_name", productName)
    .contains("Remove")
    .click();
  }

export function verifyCart(count) {
cy.get(".shopping_cart_badge").should("have.text", count);
}