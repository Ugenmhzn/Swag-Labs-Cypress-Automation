describe("Swag Labs Data-Driven Login from Excel", () => {
  const rows = Cypress.expose("loginData") || [];

  rows.forEach((row, index) => {
    it(`Test #${index + 1}: ${row.testCase || row.username || "Login case"}`, () => {
      cy.visit("/");

      if (row.username) {
        cy.get("#user-name").type(row.username);
      }
      if (row.password) {
        cy.get("#password").type(row.password);
      }
      cy.get("#login-button").click();

      const expected = String(row.expectedResult || "").trim().toLowerCase();

      if (expected === "success") {
        cy.url().should("include", "/inventory.html");
      } else if (expected === "error") {
        cy.get('[data-test="error"]')
          .should("be.visible")
          .and("contain.text", "Epic sadface");
      } else {
        cy.get('[data-test="error"]').should("contain.text", row.expectedResult);
      }
    });
  });
});
