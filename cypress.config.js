const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // Base URL for the application under test
    baseUrl: 'https://demoqa.com',

    // Spec file pattern
    specPattern: 'cypress/e2e/**/*.cy.js',

    // Support file
    supportFile: 'cypress/support/e2e.js',

    // Viewport settings
    viewportWidth: 1280,
    viewportHeight: 720,

    // Timeouts
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,

    // Retry configuration (helps with flaky tests - Week 5 topic)
    retries: {
      runMode: 2,
      openMode: 0,
    },

    // Video and screenshots
    video: true,
    screenshotOnRunFailure: true,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',

    // Environment variables (Week 3 topic)
    env: {
      apiUrl: 'https://demoqa.com',
      loginUrl: '/login',
      booksUrl: '/books',
      profileUrl: '/profile',
      // Test user credentials (for demo purposes only)
      testUser: 'testuser',
      testPassword: 'Test@1234',
    },

    setupNodeEvents(on, config) {
      // Node event listeners can be added here
      // Useful for plugins, custom tasks, etc.
      return config
    },
  },
})
