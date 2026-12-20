class LoginPage {
    visit() {
        cy.visit('/');
    }   

    usernameInput() {
    return cy.get('[data-test="username"]');
  }

  passwordInput() {
    return cy.get('[data-test="password"]');
  }

  loginButton() {
    return cy.get('[data-test="login-button"]');
  }

  errorMessage() {
    return cy.get('[data-test="error"]');
  }

  // Action methods
  enterUsername(username) {
    this.usernameInput().clear().type(username);
  }

  enterPassword(password) {
    this.passwordInput().type(password);
  }

  submit() {
    this.loginButton().click();
  }

  // Combined reusable login method
  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.submit();
  }
}

module.exports = new LoginPage();