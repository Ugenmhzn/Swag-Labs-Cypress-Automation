const { defineConfig } = require("cypress");
const xlsx = require("xlsx");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com/',
    setupNodeEvents(on, config) {
      const filepath = path.resolve('cypress/fixtures/Book1.xlsx');
      const workbook = xlsx.readFile(filepath);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      if (!worksheet) {
        throw new Error(`Sheet "${sheetName}" not found in ${filepath}`);
      }

      const data = xlsx.utils.sheet_to_json(worksheet);
      config.expose.loginData = data;
      return config;
    },
  },
});
