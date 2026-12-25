describe("Loign Test", () => {

    it("should login successfully with valid credentials", () => {

        cy.visit("/");
        cy.login("standard_user", "secret_sauce");
        cy.url().should("include", "/inventory.html");
    });
});