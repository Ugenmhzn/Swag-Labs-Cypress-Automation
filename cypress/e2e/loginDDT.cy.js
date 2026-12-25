const LoginPage = require("../support/Pages/loginPage");
const InventoryPage = require("../support/Pages/inventoryPage");
const loginData = require("../fixtures/loginData.json");

describe("Login Page Data-Driven Testing", () => {
  const login = new LoginPage();
  const inventory = new InventoryPage();

  loginData.forEach((data) => {
    it(`${data.testCase}`, () => {
      login.visit();
      login.login(data.username, data.password);
      if (data.expectedResult.includes("logged in successfully")) {
        inventory.assertLoaded();
      } else {
        login.errorMessage().should("be.visible");
      }
    });
  });
});