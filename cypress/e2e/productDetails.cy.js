describe("Product details", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("standard_user", "secret_sauce");
  });

  it("shows product details that match the inventory listing", () => {
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack").within(() => {
      cy.get('[data-test="inventory-item-desc"]')
        .invoke("text")
        .as("productDescription");
      cy.get('[data-test="inventory-item-price"]')
        .invoke("text")
        .as("productPrice");
      cy.get('[data-test="inventory-item-name"]').click();
    });

    cy.get('[data-test="inventory-item-name"]').should(
      "have.text",
      "Sauce Labs Backpack"
    );
    cy.get("@productDescription").then((description) => {
      cy.get('[data-test="inventory-item-desc"]').should("have.text", description);
    });
    cy.get("@productPrice").then((price) => {
      cy.get('[data-test="inventory-item-price"]').should("have.text", price);
    });
    cy.get(".inventory_details_img").should("be.visible");
  });

  it("returns to inventory from the product details page", () => {
    cy.get('[data-test="inventory-item-name"]').first().click();
    cy.get('[data-test="back-to-products"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get('[data-test="inventory-item"]').should("have.length", 6);
  });

  it("adds and removes a product from its details page", () => {
    cy.get('[data-test="inventory-item-name"]').first().click();
    cy.get('[data-test="add-to-cart"]').click();
    cy.get('[data-test="remove"]').should("have.text", "Remove");
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");
    cy.get('[data-test="remove"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
  });

  it("blocks an invalid product ID without showing a product", () => {
    cy.visit("/inventory-item.html?id=999", { failOnStatusCode: false });
    cy.get('[data-test="inventory-item-name"]').should("not.exist");
    cy.get('[data-test="back-to-products"]').should("not.exist");
  });
});
