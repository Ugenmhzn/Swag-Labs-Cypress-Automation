const LoginPage = require("../support/Pages/loginPage");
const CartPage = require("../support/Pages/cartPage");

describe("Shopping cart", () => {
  const loginPage = new LoginPage();
  const cartPage = new CartPage();

  beforeEach(() => {
    loginPage.visit();
    loginPage.login("standard_user", "secret_sauce");
  });

  it("adds and removes the named product, then opens the cart", () => {
    cartPage.addItemByName("Sauce Labs Backpack");
    cartPage.addItemByName("Sauce Labs Bike Light");
    cartPage.cartBadge().should("have.text", "2");

    cartPage.removeItemByName("Sauce Labs Backpack");
    cartPage.cartBadge().should("have.text", "1");

    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Add to cart");
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Bike Light")
      .find("button")
      .should("have.text", "Remove");

    cartPage.openCart();
    cy.url().should("include", "/cart.html");
    cy.get(".cart_item").should("have.length", 1);
    cy.contains(".cart_item", "Sauce Labs Bike Light").should("be.visible");
  });

  it("shows accurate product details and quantity in the cart", () => {
    cartPage.addItemByName("Sauce Labs Backpack");
    cartPage.addItemByName("Sauce Labs Bike Light");
    cartPage.openCart();

    cy.get(".cart_item").should("have.length", 2);
    cy.contains(".cart_item", "Sauce Labs Backpack")
      .should("contain.text", "$29.99")
      .find(".cart_quantity")
      .should("have.text", "1");
    cy.contains(".cart_item", "Sauce Labs Bike Light")
      .should("contain.text", "$9.99")
      .find(".cart_quantity")
      .should("have.text", "1");
  });

  it("removes an item in the cart and continues shopping", () => {
    cartPage.addItemByName("Sauce Labs Backpack");
    cartPage.addItemByName("Sauce Labs Bike Light");
    cartPage.openCart();

    cy.contains(".cart_item", "Sauce Labs Backpack")
      .find("button")
      .click();
    cartPage.cartBadge().should("have.text", "1");
    cy.get(".cart_item").should("have.length", 1);
    cy.get('[data-test="continue-shopping"]').click();
    cy.url().should("include", "/inventory.html");
  });

  it("preserves cart contents after logout and login", () => {
    cartPage.addItemByName("Sauce Labs Bike Light");
    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="logout-sidebar-link"]').click();
    loginPage.login("standard_user", "secret_sauce");

    cartPage.cartBadge().should("have.text", "1");
    cartPage.openCart();
    cy.contains(".cart_item", "Sauce Labs Bike Light").should("be.visible");
  });
});
