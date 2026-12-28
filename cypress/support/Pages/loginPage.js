class LoginPage {
  visit() {
    cy.visit("/");
  }

  usernameInput() {
    return cy.xpath('//*[@data-test="username"]');
  }

  passwordInput() {
    return cy.xpath('//*[@data-test="password"]');
  }

  loginButton() {
    return cy.xpath('//*[@id="login-button"] | //*[@data-test="login-button"]');
  }

  errorMessage() {
    return cy.xpath('//*[@data-test="error"]');
  }

  errorStyledInputs() {
    return cy.xpath(
      "//*[contains(concat(' ', normalize-space(@class), ' '), ' input_error ') and contains(concat(' ', normalize-space(@class), ' '), ' form_input ')]"
    );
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