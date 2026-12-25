class LoginPage {
  visit() {
    cy.visit("/");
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
    this.usernameInput().clear();
    if (username !== "") {
      this.usernameInput().type(username);
    }
  }

  enterPassword(password) {
    this.passwordInput().clear();
    if (password !== "") {
      this.passwordInput().type(password);
    }
  }

  submit() {
    this.loginButton().click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.submit();
  }
}

module.exports = LoginPage;