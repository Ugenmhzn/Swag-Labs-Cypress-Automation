describe("Inventory cart badge", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("standard_user", "secret_sauce");
  });

  it("increments the badge when products are added and decrements when removed", () => {
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");

    cy.contains('[data-test="inventory-item"]', "Sauce Labs Bike Light")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "2");

    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");
  });

  it("preserves the signed-in session and cart badge after a refresh", () => {
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.reload();

    cy.url().should("include", "/inventory.html");
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");
  });
});
