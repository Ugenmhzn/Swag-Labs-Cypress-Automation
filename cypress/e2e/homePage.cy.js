const LoginPage = require("../support/Pages/loginPage");
const HomePage = require("../support/Pages/homePage");

describe("Home page", () => {
  const loginPage = new LoginPage();
  const homePage = new HomePage();

  beforeEach(() => {
    loginPage.visit();
    loginPage.login("standard_user", "secret_sauce");
  });

  it("shows the inventory page title and all six products", () => {
    homePage.pageTitle().should("have.text", "Products");
    homePage.verifyAllProductsComplete(6);
  });

  it("renders the inventory header, footer, and social destinations", () => {
    cy.get('[data-test="open-menu"]').should("be.visible");
    cy.get(".app_logo").should("have.text", "Swag Labs");
    cy.get('[data-test="shopping-cart-link"]').should("be.visible");
    cy.get(".footer_copy").should("be.visible").and("contain.text", "Sauce Labs");

    cy.get('[data-test="social-x"]')
      .should("have.attr", "target", "_blank")
      .and("have.attr", "href")
      .and("include", "x.com");
    cy.get('[data-test="social-facebook"]')
      .should("have.attr", "target", "_blank")
      .and("have.attr", "href")
      .and("include", "facebook.com");
    cy.get('[data-test="social-linkedin"]')
      .should("have.attr", "target", "_blank")
      .and("have.attr", "href")
      .and("include", "linkedin.com");
  });

  it("loads a product image for every inventory item", () => {
    cy.get('[data-test="inventory-item"] img').each(($image) => {
      cy.wrap($image)
        .should("be.visible")
        .and(($img) => {
          expect($img[0].naturalWidth).to.be.greaterThan(0);
        });
    });
  });
});
