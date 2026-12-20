const loginPage = require("../support/pages/loginPage");
const loginData = require("../fixtures/loginData.json");

describe("Login Page Data-Driven Testing", () => {
    const login = new loginPage();

    loginData.forEach((data) => {
        it(`${data.testCase}`, () => {
            cy.visit("/");
            login.login(data.username, data.password);
            if (data.expectedResult === "success") {
                cy.url().should("include", "/inventory.html");
                cy.get(".inventory_list").should("be.visible");
            } else {
                login.errorMessage().should("be.visible").and("contain.text", data.expectedErrorMessage);
            }
        });
    });
});