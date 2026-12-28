
import {
    addproductsToCart,
    removeproductsFromCart,
    verifyCart,
  } from "../utils/inventoryFunctions.cy.js";

  describe("Cart scenarios ", () => {

    beforeEach(() => {
      cy.visit("/");
      cy.login("standard_user", "secret_sauce");
    });

    it("should add a product to the cart", () => {
      addproductsToCart("Sauce Labs Backpack");
      verifyCart(1);
    });

    it("should remove a product from the cart", () => {
      addproductsToCart("Sauce Labs Backpack");
      verifyCart(1);
      removeproductsFromCart("Sauce Labs Backpack");
      verifyCart(0);
    });
    
});