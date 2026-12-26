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
});

    