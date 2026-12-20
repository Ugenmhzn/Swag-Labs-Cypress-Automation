describe('Login Scenarios', () => {
  beforeEach(() => {
    cy.log("Starting login Scenarios test suite");
  });
  beforeeach(() => {
    cy.visit('/');
  });
  afterEach(() => {
    cy.clearCookies();
    cy.clearAllLocalStorage();
  });

    after(() => {
        cy.log("Completed login Scenarios test suite");
    });

    it("logs in successfully with a valid user", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });
  it("blocks login and shows an error for a locked-out user", () => {
    cy.get('[data-test="username"]').type("locked_out_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("eq", "https://saucedemo.com");
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Epic sadface: Sorry, this user has been locked out.");
  });

  it("shows an error message when entering invalid credentials", () => {
    cy.get('[data-test="username"]').type("invalid_user");
    cy.get('[data-test="password"]').type("wrong_pass");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("eq", "https://saucedemo.com");
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and(
        "contain.text",
        "Epic sadface: Username and password do not match any user in this service"
      );
  });

  it("shows a validation error when username is left blank", () => {
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("eq", "https://saucedemo.com");
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Epic sadface: Username is required");
  });
});   