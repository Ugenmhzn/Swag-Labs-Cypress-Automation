const LoginPage = require("../support/Pages/loginPage");
const NavigationPage = require("../support/Pages/navigationPage");

describe("Product navigation and sorting", () => {
  const loginPage = new LoginPage();
  const navigationPage = new NavigationPage();

  beforeEach(() => {
    loginPage.visit();
    loginPage.login("standard_user", "secret_sauce");
  });

  it("sorts product names alphabetically in both directions", () => {
    navigationPage.sortBy("za");
    navigationPage
      .firstItemName()
      .should("have.text", "Test.allTheThings() T-Shirt (Red)");

    navigationPage.sortBy("az");
    navigationPage.firstItemName().should("have.text", "Sauce Labs Backpack");
  });

  it("sorts product prices from low to high and high to low", () => {
    navigationPage.sortBy("lohi");
    navigationPage.firstItemPrice().should("have.text", "$7.99");

    navigationPage.sortBy("hilo");
    navigationPage.firstItemPrice().should("have.text", "$49.99");
  });

  it("opens and closes the sidebar and returns to all items", () => {
    cy.get('[data-test="inventory-item-name"]').first().click();
    cy.url().should("include", "/inventory-item.html");

    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="inventory-sidebar-link"]').click();
    cy.url().should("include", "/inventory.html");

    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="about-sidebar-link"]')
      .should("have.attr", "href")
      .and("include", "saucelabs.com");
    cy.get("#react-burger-cross-btn").click();
    cy.get(".bm-menu-wrap").should("not.be.visible");
  });

  it("clears the cart using Reset App State", () => {
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Bike Light")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "2");

    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="reset-sidebar-link"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
  });

  it("preserves the recorded sorting defect for problem_user", () => {
    cy.clearCookies();
    cy.clearAllLocalStorage();
    loginPage.visit();
    loginPage.login("problem_user", "secret_sauce");

    navigationPage.itemNames().then(($items) => {
      const beforeSort = [...$items].map((item) => item.innerText);
      navigationPage.sortBy("lohi");
      navigationPage.itemNames().then(($sortedItems) => {
        const afterSort = [...$sortedItems].map((item) => item.innerText);
        expect(afterSort).to.deep.equal(beforeSort);
      });
    });
  });
});
