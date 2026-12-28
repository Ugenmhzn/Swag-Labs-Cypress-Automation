describe("Inventory sorting and responsive layout", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("standard_user", "secret_sauce");
  });

  it("sorts inventory prices in both directions", () => {
    cy.get('[data-test="product-sort-container"]').select("lohi");
    cy.get('[data-test="inventory-item-price"]').first().should("have.text", "$7.99");

    cy.get('[data-test="product-sort-container"]').select("hilo");
    cy.get('[data-test="inventory-item-price"]').first().should("have.text", "$49.99");
  });

  it("keeps the inventory usable at desktop, tablet, and mobile sizes", () => {
    [
      [1920, 1080],
      [768, 1024],
      [375, 812],
    ].forEach(([width, height]) => {
      cy.viewport(width, height);
      cy.get('[data-test="inventory-item"]').should("have.length", 6);
      cy.get('[data-test="title"]').should("be.visible");
      cy.document()
        .its("documentElement.scrollWidth")
        .should("be.lte", width);
    });
  });
});
