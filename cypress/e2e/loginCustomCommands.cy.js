describe("Loign Test", () => {

    it("should login successfully with valid credentials", () => {

        cy.visit("/");
        cy.login("standard_user", "secret_sauce");
        cy.url().should("include", "/inventory.html");
    });

    it("shows the required-username validation for an empty login", () => {
        cy.visit("/");
        cy.login("", "secret_sauce");
        cy.get('[data-test="error"]')
            .should("be.visible")
            .and("contain.text", "Epic sadface: Username is required");
    });
});