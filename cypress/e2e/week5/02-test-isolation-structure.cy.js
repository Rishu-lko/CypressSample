// =============================================================
// WEEK 5 - Test Isolation & Structure
// Best practices for organizing and isolating tests
// =============================================================

describe('Week 5: Test Isolation & Structure', () => {

  // ===== SECTION 1: Test Isolation =====
  context('Test Isolation Principles', () => {

    // ✅ GOOD: Each test sets up its own state
    beforeEach(() => {
      // Fresh start for each test
      cy.clearCookies()
      cy.clearLocalStorage()
      cy.visit('/books')
    })

    it('Test 1: should work independently', () => {
      cy.get('#searchBox').type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })

    it('Test 2: should not depend on Test 1', () => {
      // This test starts fresh - searchBox is empty
      cy.get('#searchBox').should('have.value', '')
      cy.get('.rt-tbody a').should('have.length.greaterThan', 0)
    })

    it('Test 3: demonstrates cy.session() for shared auth', () => {
      // cy.session() caches and restores session between tests
      // This avoids re-logging in for every test while maintaining isolation

      // cy.session('user-session', () => {
      //   cy.visit('/login')
      //   cy.get('#userName').type('testuser')
      //   cy.get('#password').type('Test@1234')
      //   cy.get('#login').click()
      //   cy.url().should('include', '/profile')
      // })

      // After session restore, visit the page you need
      // cy.visit('/books')

      cy.log('cy.session() caches auth state for faster tests')
    })
  })

  // ===== SECTION 2: Test Suite Structure =====
  context('Structuring Test Suites', () => {

    it('demonstrates proper describe/context/it nesting', () => {
      // STRUCTURE PATTERN:
      //
      // describe('Feature Name') {          ← Top-level feature
      //   context('Scenario Group') {        ← Group related scenarios
      //     beforeEach(() => {})              ← Common setup
      //
      //     it('specific test case') {       ← Individual test
      //     }
      //   }
      // }
      //
      // NAMING CONVENTIONS:
      // describe: "Feature: User Authentication"
      // context: "When user has valid credentials"
      // it: "should redirect to dashboard"

      cy.log('See the file structure for naming examples')
    })
  })

  // ===== SECTION 3: AAA Pattern =====
  context('Arrange-Act-Assert (AAA) Pattern', () => {

    it('should follow AAA pattern', () => {
      // ARRANGE - Set up test preconditions
      cy.intercept('GET', '**/BookStore/v1/Books').as('booksApi')
      cy.visit('/books')
      cy.wait('@booksApi')

      // ACT - Perform the action under test
      cy.get('#searchBox').type('Git')

      // ASSERT - Verify the expected outcome
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })
  })

  // ===== SECTION 4: Hooks Best Practices =====
  context('Hooks Best Practices', () => {

    // ✅ GOOD: Use beforeEach for per-test setup
    beforeEach(() => {
      cy.visit('/books')
    })

    // ⚠️  CAUTION: before() runs once for the entire context
    // Only use for expensive operations that don't affect test isolation
    // before(() => {
    //   // One-time setup (e.g., seed database)
    // })

    // ✅ GOOD: afterEach for cleanup (if needed)
    afterEach(() => {
      // Clean up test artifacts
      // Note: Cypress automatically clears cookies between tests in most cases
    })

    it('Test A', () => {
      cy.get('.main-header').should('contain.text', 'Book Store')
    })

    it('Test B', () => {
      cy.get('#searchBox').should('be.visible')
    })
  })
})
