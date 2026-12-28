describe("Inventory UI and compatibility smoke checks", () => {
  it("keeps the login controls visible and masks password input", () => {
    cy.visit("/");
    cy.get('[data-test="username"]').should("be.visible");
    cy.get('[data-test="password"]')
      .should("be.visible")
      .and("have.attr", "type", "password");
    cy.get('[data-test="login-button"]').should("be.visible");
  });

  it("renders aligned inventory header controls and complete product cards", () => {
    cy.visit("/");
    cy.login("standard_user", "secret_sauce");

    cy.get(".app_logo").should("be.visible");
    cy.get('[data-test="shopping-cart-link"]').should("be.visible");
    cy.get(".app_logo").then(($logo) => {
      const logo = $logo[0].getBoundingClientRect();
      cy.get('[data-test="shopping-cart-link"]').then(($cart) => {
        const cart = $cart[0].getBoundingClientRect();
        const logoCenter = logo.top + logo.height / 2;
        const cartCenter = cart.top + cart.height / 2;
        expect(Math.abs(logoCenter - cartCenter)).to.be.lessThan(16);
      });
    });
    cy.get('[data-test="inventory-item"]').should("have.length", 6);
    cy.get('[data-test="inventory-item"]').each(($item) => {
      cy.wrap($item).find("img").should("be.visible");
      cy.wrap($item).find("button").should("be.visible");
    });
  });

  it("detects the recorded problem_user and visual_user UI defects", () => {
    cy.visit("/");
    cy.login("problem_user", "secret_sauce");
    cy.get('[data-test="inventory-item"] img').then(($images) => {
      const imageSources = [...$images].map((image) => image.src);
      expect(new Set(imageSources).size).to.be.lessThan(imageSources.length);
    });

    cy.clearCookies();
    cy.clearAllLocalStorage();
    cy.visit("/");
    cy.login("visual_user", "secret_sauce");
    cy.get(".app_logo").then(($logo) => {
      const logo = $logo[0].getBoundingClientRect();
      cy.get('[data-test="shopping-cart-link"]').then(($cart) => {
        const cart = $cart[0].getBoundingClientRect();
        const logoCenter = logo.top + logo.height / 2;
        const cartCenter = cart.top + cart.height / 2;
        expect(Math.abs(logoCenter - cartCenter)).to.be.greaterThan(16);
      });
    });
  });

  it("completes the core purchase flow in the active Cypress browser", () => {
    cy.visit("/");
    cy.login("standard_user", "secret_sauce");
    cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type("Ugen");
    cy.get('[data-test="lastName"]').type("Maharjan");
    cy.get('[data-test="postalCode"]').type("44600");
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    cy.contains("Thank you for your order!").should("be.visible");
  });
});
