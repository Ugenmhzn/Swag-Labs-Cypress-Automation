describe("Checkout", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("standard_user", "secret_sauce");
  });

  function openCheckoutWithItems() {
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
  }

  it("opens checkout and cancel returns to the cart without losing items", () => {
    openCheckoutWithItems();
    cy.url().should("include", "/checkout-step-one.html");
    cy.get('[data-test="cancel"]').click();
    cy.url().should("include", "/cart.html");
    cy.contains(".cart_item", "Sauce Labs Backpack").should("be.visible");
  });

  it("validates first name, last name, and postal code in order", () => {
    openCheckoutWithItems();
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should("contain.text", "First Name is required");

    cy.get('[data-test="firstName"]').type("Ugen");
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should("contain.text", "Last Name is required");

    cy.get('[data-test="lastName"]').type("Maharjan");
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should("contain.text", "Postal Code is required");
  });

  it("records the known last-name field defect for problem_user", () => {
    cy.clearCookies();
    cy.clearAllLocalStorage();
    cy.visit("/");
    cy.login("problem_user", "secret_sauce");
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type("Ugen");
    cy.get('[data-test="lastName"]').type("Maharjan");
    cy.get('[data-test="lastName"]').should("have.value", "");
    cy.get('[data-test="firstName"]').should("not.have.value", "Ugen");
  });

  it("calculates checkout subtotal, tax, and total correctly", () => {
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Bike Light")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type("Ugen");
    cy.get('[data-test="lastName"]').type("Maharjan");
    cy.get('[data-test="postalCode"]').type("44600");
    cy.get('[data-test="continue"]').click();

    cy.get('[data-test="payment-info-value"]').should("have.text", "SauceCard #31337");
    cy.get('[data-test="shipping-info-value"]').should(
      "have.text",
      "Free Pony Express Delivery!"
    );
    cy.get('[data-test="subtotal-label"]').should("have.text", "Item total: $39.98");
    cy.get('[data-test="tax-label"]').should("have.text", "Tax: $3.20");
    cy.get('[data-test="total-label"]').should("have.text", "Total: $43.18");
  });

  it("completes an order and returns home with an empty cart", () => {
    openCheckoutWithItems();
    cy.get('[data-test="firstName"]').type("Ugen");
    cy.get('[data-test="lastName"]').type("Maharjan");
    cy.get('[data-test="postalCode"]').type("44600");
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    cy.url().should("include", "/checkout-complete.html");
    cy.contains("Thank you for your order!").should("be.visible");
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
    cy.get('[data-test="back-to-products"]').click();
    cy.url().should("include", "/inventory.html");
  });

  it("allows checkout to start with an empty cart", () => {
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.url().should("include", "/checkout-step-one.html");
  });
});
