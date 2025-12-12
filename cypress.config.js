const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "5d1byu", // <<--- coloque o ID do Dashboard aqui

  e2e: {
    baseUrl: 'http://lojaebac.ebaconline.art.br/',
    video: true,              // grava vídeo das execuções
    screenshotOnRunFailure: true, // screenshot automático em falhas

    setupNodeEvents(on, config) {
      return config;
    },
  },
});

