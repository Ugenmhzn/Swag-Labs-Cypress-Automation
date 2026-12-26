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
});
