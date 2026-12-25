const { defineConfig } = require("cypress");
const xlsx = require("xlsx");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com/',
    setupNodeEvents(on, config) {
      const filepath = path.resolve('C:\\Users\\user\\Documents\\automation\\cypress\\Book1.xlsx');
      const workbook = xlsx.readFile(filepath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const data = xlsx.utils.sheet_to_json(sheet);

      config.env.loginData = data;
      return config;

      // implement node event listeners here
    },
  },
});
