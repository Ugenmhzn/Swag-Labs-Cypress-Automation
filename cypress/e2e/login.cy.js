const LoginPage = require("../support/Pages/loginPage");
const InventoryPage = require("../support/Pages/inventoryPage");

describe("Login Scenarios", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it("logs in successfully with a valid user", () => {
    loginPage.login("standard_user", "secret_sauce");
    inventoryPage.assertLoaded();
  });

  it("logs in successfully using XPath page object locators", () => {
    loginPage.usernameInput().type("standard_user");
    loginPage.usernameInput().should("be.visible");
    loginPage.errorStyledInputs().should("have.length", 2);
    loginPage.passwordInput().type("secret_sauce");
    loginPage.submit();

    inventoryPage.assertLoaded();
  });

  it("blocks login and shows an error for a locked-out user", () => {
    loginPage.login("locked_out_user", "secret_sauce");
    cy.url().should("eq", "https://www.saucedemo.com/");
    loginPage.errorMessage()
      .should("be.visible")
      .and("contain.text", "Epic sadface: Sorry, this user has been locked out.");
  });

  it("shows an error message when entering invalid credentials", () => {
    loginPage.login("invalid_user", "wrong_pass");
    cy.url().should("eq", "https://www.saucedemo.com/");

    loginPage.errorMessage()
      .should("be.visible")
      .and(
        "contain.text",
        "Epic sadface: Username and password do not match any user in this service"
      );
  });

  it("shows a validation error when username is left blank", () => {
    loginPage.passwordInput().type("secret_sauce");
    loginPage.submit();
    cy.url().should("eq", "https://www.saucedemo.com/");

    loginPage.errorMessage()
      .should("be.visible")
      .and("contain.text", "Epic sadface: Username is required");
  });

  it("shows a validation error when password is left blank", () => {
    loginPage.usernameInput().type("standard_user");
    loginPage.submit();
    loginPage.errorMessage()
      .should("be.visible")
      .and("contain.text", "Epic sadface: Password is required");
  });
});