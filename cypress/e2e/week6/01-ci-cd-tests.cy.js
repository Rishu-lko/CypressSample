// =============================================================
// WEEK 6 - MODULE: CI/CD & TEAM PROJECT
// Topic: Running Cypress in CI/CD, Reporting
// =============================================================

describe('Week 6: CI/CD Ready Tests', () => {

  // ===== SECTION 1: Tests Designed for CI =====
  context('CI-Friendly Test Patterns', () => {

    beforeEach(() => {
      // Always intercept API calls in CI tests
      cy.intercept('GET', '**/BookStore/v1/Books').as('booksApi')
    })

    it('should run reliably in headless mode', () => {
      // CI tests run headless (no browser UI visible)
      // Ensure tests don't depend on visual viewport interactions

      cy.visit('/books')
      cy.wait('@booksApi')

      // Use assertions that work in headless mode
      cy.get('.main-header').should('have.text', 'Book Store')
      cy.get('#searchBox').should('exist')
    })

    it('should handle slower CI environments', { defaultCommandTimeout: 15000 }, () => {
      // CI environments can be slower than local machines
      // Increase timeouts for CI reliability

      cy.visit('/books')
      cy.wait('@booksApi')
      cy.get('.rt-tbody a').should('have.length.greaterThan', 0)
    })

    it('should generate meaningful test names for reports', () => {
      // Good test names appear in CI reports and dashboards
      // Pattern: "should [action] [expected result]"

      cy.visit('/books')
      cy.wait('@booksApi')

      cy.get('#searchBox').type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })
  })

  // ===== SECTION 2: Tags & Filtering for CI =====
  context('Test Organization for CI', () => {

    // Use tags or grep plugin to run subsets in CI
    // npm install @cypress/grep
    // Then: npx cypress run --env grepTags="@smoke"

    it('should verify homepage loads [@smoke]', () => {
      cy.visit('/books')
      cy.get('.main-header').should('be.visible')
    })

    it('should verify search works [@regression]', () => {
      cy.visit('/books')
      cy.get('#searchBox').type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })

    it('should verify book details [@regression]', () => {
      cy.visit('/books')
      cy.contains('a', 'Git Pocket Guide').click()
      cy.get('#title-wrapper').should('be.visible')
    })
  })

  // ===== SECTION 3: Artifacts & Evidence =====
  context('Test Artifacts for CI', () => {

    it('should capture screenshot on demand', () => {
      cy.visit('/books')

      // Manual screenshot (saved to cypress/screenshots/)
      cy.screenshot('book-store-homepage')

      cy.get('#searchBox').type('Git')
      cy.screenshot('search-results-git')
    })

    it('should demonstrate video recording', () => {
      // Video recording is automatic when running via CLI
      // Configure in cypress.config.js: video: true
      // Videos saved to cypress/videos/

      cy.visit('/books')
      cy.get('#searchBox').type('JavaScript')
      cy.get('.rt-tbody').should('contain.text', 'JavaScript')

      cy.log('This entire test run is recorded as video in CI')
    })
  })
})
