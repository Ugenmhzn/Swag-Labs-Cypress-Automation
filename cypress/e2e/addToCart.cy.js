describe("Inventory Page - cart badge count", () => {
  before(() => {});
  beforeEach(() => {});
  afterEach(() => {});
  after(() => {});

  it("should increase cart count by 1 after adding an item", () => {
    let beforeCount;

    cy.xpath("(//button[text()='Add to cart'])[1]")
      .click()
      .then(() => {
        cy.get('[data-test="shopping-cart-badge"]')
          .invoke("text")
          .then((text) => {
            beforeCount = parseInt(text.trim());

            cy.xpath("(//button[text()='Add to cart'])[2]").click();
            cy.get('[data-test="shopping-cart-badge"]')
              .invoke("text")
              .then((text) => {
                const afterCount = parseInt(text.trim());
                expect(afterCount - beforeCount).to.equal(1);
                wait(1000);
              });
          });
      });
  });
});