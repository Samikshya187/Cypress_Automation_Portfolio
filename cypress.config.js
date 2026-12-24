const { defineConfig } = require("cypress");
const env = require("./cypress/cypress.env.json");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      config.env = {
        ...config.env,
        ...env,
      };

      return config;
    },
  },
});