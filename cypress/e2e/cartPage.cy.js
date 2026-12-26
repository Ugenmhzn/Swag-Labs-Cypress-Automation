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
});
