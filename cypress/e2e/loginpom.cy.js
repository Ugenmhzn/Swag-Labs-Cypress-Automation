const LoginPage = require("../support/Pages/loginPage");
const InventoryPage = require("../support/Pages/inventoryPage");

describe("Login and Inventory Page Objects", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it("should login successfully with valid credentials", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();
  });

  it("should add and remove a product from the inventory", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();
    inventoryPage.addToCart("Sauce Labs Backpack");
    inventoryPage.verifyCartCount(1);
    inventoryPage.removeFromCart("Sauce Labs Backpack");
    inventoryPage.verifyCartCount(0);
  });

  it("should show an error message for invalid credentials", () => {
    loginPage.login("invalid_user", "wrong_pass");
    loginPage.errorMessage().should("be.visible");
  });

  it("rejects direct access to inventory while logged out", () => {
    cy.visit("/inventory.html", { failOnStatusCode: false });
    cy.get(".inventory_list").should("not.exist");
    cy.get('[data-test="login-button"]').should("not.exist");
  });

  it("keeps the user logged out after browser Back following logout", () => {
    loginPage.login("standard_user", "secret_sauce");
    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="logout-sidebar-link"]').click();
    cy.go("back");

    cy.get('[data-test="login-button"]').should("be.visible");
  });
});

    