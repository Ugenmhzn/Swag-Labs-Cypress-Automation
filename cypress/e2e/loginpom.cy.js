import loginPage from "../support/pages/loginPage";

describe("Login Page", () => {
    const login = new loginPage();


    beforeEach(() => {
        login.visit();
    });

    it("should login successfully with valid credentials", () => {
        login.usernameInput().type("standard_user");
        login.passwordInput().type("secret_sauce");
        login.loginButton().click();
        cy.url().should("include", "/inventory.html");
    });

    it("should show an error message for invalid credentials", () => {
        login.usernameInput().type("invalid_user");
        login.passwordInput().type("wrong_pass");
        login.loginButton().click(); 
        login.errorMessage().should("be.visible");

    });
});
    