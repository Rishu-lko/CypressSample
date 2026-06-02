// =============================================================
// WEEK 3 - Environment Variables & Configuration
// Managing different environments, configs, and secrets
// =============================================================

describe('Week 3: Environment Variables & Configuration', () => {

  // ===== SECTION 1: Accessing Environment Variables =====
  context('Accessing Environment Variables', () => {

    it('should access env vars defined in cypress.config.js', () => {
      // Access environment variables defined in config
      const apiUrl = Cypress.env('apiUrl')
      const loginUrl = Cypress.env('loginUrl')

      cy.log(`API URL: ${apiUrl}`)
      cy.log(`Login URL: ${loginUrl}`)

      expect(apiUrl).to.not.be.empty
      expect(loginUrl).to.equal('/login')
    })

    it('should access baseUrl from config', () => {
      // Access Cypress configuration
      const baseUrl = Cypress.config('baseUrl')
      const timeout = Cypress.config('defaultCommandTimeout')

      cy.log(`Base URL: ${baseUrl}`)
      cy.log(`Default Timeout: ${timeout}`)

      expect(baseUrl).to.include('demoqa')
    })

    it('should use env vars in test logic', () => {
      // Use environment variables for dynamic behavior
      const testUser = Cypress.env('testUser')

      cy.visit(Cypress.env('loginUrl'))
      cy.get('#userName').type(testUser)
      cy.get('#userName').should('have.value', testUser)
    })
  })

  // ===== SECTION 2: Multiple Environments =====
  context('Working with Multiple Environments', () => {

    it('demonstrates environment-based URL selection', () => {
      // TRAINER NOTE: Show how to run with different configs
      //
      // Method 1: Command line override
      // npx cypress run --env apiUrl=https://staging-api.example.com
      //
      // Method 2: cypress.env.json file (gitignored)
      // {
      //   "apiUrl": "https://staging-api.example.com",
      //   "testUser": "staging_user"
      // }
      //
      // Method 3: System environment variables
      // CYPRESS_apiUrl=https://staging-api.example.com npx cypress run
      //
      // Method 4: Different config files
      // npx cypress run --config-file cypress.staging.config.js

      const currentEnv = Cypress.env('apiUrl')
      cy.log(`Currently testing against: ${currentEnv}`)
    })

    it('demonstrates conditional test logic based on environment', () => {
      const apiUrl = Cypress.env('apiUrl')

      if (apiUrl.includes('staging')) {
        cy.log('Running in STAGING environment')
        // Staging-specific setup
      } else if (apiUrl.includes('production')) {
        cy.log('Running in PRODUCTION environment')
        // Production-specific assertions
      } else {
        cy.log('Running in DEVELOPMENT/DEFAULT environment')
      }
    })
  })

  // ===== SECTION 3: Config Overrides =====
  context('Configuration Overrides', () => {

    it('should override timeout for specific test', { defaultCommandTimeout: 15000 }, () => {
      // This test has a longer timeout (15s instead of default 10s)
      cy.visit('/books')
      cy.get('#searchBox').should('be.visible')
    })

    it('should override retries for specific test', { retries: 3 }, () => {
      // This test will retry up to 3 times on failure
      cy.visit('/books')
      cy.get('.main-header').should('have.text', 'Book Store')
    })

    it('should override viewport for specific test', { viewportWidth: 375, viewportHeight: 667 }, () => {
      // Test mobile viewport (iPhone SE size)
      cy.visit('/books')
      cy.get('.main-header').should('be.visible')
    })
  })

  // ===== SECTION 4: Best Practices for Test Data =====
  context('Test Data Best Practices', () => {

    it('GOOD: Use fixtures for static test data', () => {
      cy.fixture('users.json').then((users) => {
        // Fixtures keep test data separate from test logic
        expect(users.validUser.username).to.not.be.empty
      })
    })

    it('GOOD: Use env vars for environment-specific values', () => {
      // URLs, API endpoints change per environment
      const apiUrl = Cypress.env('apiUrl')
      expect(apiUrl).to.be.a('string')
    })

    it('GOOD: Generate unique data for create operations', () => {
      const uniqueId = `test_${Date.now()}`
      cy.log(`Unique ID for this test run: ${uniqueId}`)
      // Use uniqueId for creating resources to avoid conflicts
    })

    it('INFO: Never hardcode secrets in test files', () => {
      // BAD: const password = "actualPassword123"

      // GOOD: Use cypress.env.json (add to .gitignore)
      // GOOD: Use CI/CD environment variables
      // GOOD: Use Cypress.env('password')

      cy.log('Secrets should come from env vars or cypress.env.json')
    })
  })
})
