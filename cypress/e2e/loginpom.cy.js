const LoginPage = require("../support/Pages/loginPage");
const InventoryPage = require("../support/Pages/inventoryPage");
const NavigationPage = require("../support/Pages/navigationPage");
const CartPage = require("../support/Pages/cartPage");

describe("Login and Inventory Page Objects", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();
  const navigationPage = new NavigationPage();
  const cartPage = new CartPage();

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

  it("TC_Home_03: Verify all 6 products display complete details", () => {
    home.verifyAllProductsComplete(6);
  });

  it("TC_Nav_01: Verify alphabetical sorting Z-A and A-Z", () => {
    nav.sortBy("za");
    nav.firstItemName().should("have.text", "Test.allTheThings() T-Shirt (Red)");

    nav.sortBy("az");
    nav.firstItemName().should("have.text", "Sauce Labs Backpack");
  });

  it("TC_Nav_02: Verify price sorting Low-High and High-Low", () => {
    nav.sortBy("lohi");
    nav.firstItemPrice().should("have.text", "$7.99");

    nav.sortBy("hilo");
    nav.firstItemPrice().should("have.text", "$49.99");
  });

  it("TC_Cart_01: Verify shopping cart badge increments and decrements", () => {
    cart.addItemByName("Sauce Labs Backpack");
    cart.cartBadge().should("have.text", "1");

    cart.addItemByName("Sauce Labs Bike Light");
    cart.cartBadge().should("have.text", "2");

    cart.addItemByName("Sauce Labs Bolt T-Shirt");
    cart.cartBadge().should("have.text", "3");

    cart.removeItemByName("Sauce Labs Bike Light");
    cart.cartBadge().should("have.text", "2");
  });
});

    