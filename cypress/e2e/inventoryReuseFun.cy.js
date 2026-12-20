
import {
    addproductsToCart,
    removeproductsFromCart,
    verifyCart,
  } from "../utils/inventoryFunctions.cy.js";

  describe("Cart scenarios ", () => {

    beforeeach(() => {
      cy.visit("/");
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