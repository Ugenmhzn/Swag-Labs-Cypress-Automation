const LoginPage = require("../support/Pages/loginPage");
const NavigationPage = require("../support/Pages/navigationPage");

describe("Product navigation and sorting", () => {
  const loginPage = new LoginPage();
  const navigationPage = new NavigationPage();

  beforeEach(() => {
    loginPage.visit();
    loginPage.login("standard_user", "secret_sauce");
  });

  it("sorts product names alphabetically in both directions", () => {
    navigationPage.sortBy("za");
    navigationPage
      .firstItemName()
      .should("have.text", "Test.allTheThings() T-Shirt (Red)");

    navigationPage.sortBy("az");
    navigationPage.firstItemName().should("have.text", "Sauce Labs Backpack");
  });

  it("sorts product prices from low to high and high to low", () => {
    navigationPage.sortBy("lohi");
    navigationPage.firstItemPrice().should("have.text", "$7.99");

    navigationPage.sortBy("hilo");
    navigationPage.firstItemPrice().should("have.text", "$49.99");
  });
});
