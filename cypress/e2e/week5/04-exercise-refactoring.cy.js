// =============================================================
// WEEK 5 - HANDS-ON EXERCISE
// Refactor existing tests to remove flakiness and improve structure
// =============================================================

// ─────────────────────────────────────────────────────────────
// TRAINER NOTE:
// Present the "BEFORE" version first, ask trainees to identify
// problems, then guide them to the "AFTER" version.
// ─────────────────────────────────────────────────────────────

// =============== BEFORE: Flaky & Poorly Structured ===============
// (Commented out - show to trainees as the "problem" code)

/*
describe('Book Store Tests', () => {

  // ❌ PROBLEM 1: No test isolation - tests depend on each other
  it('should login', () => {
    cy.visit('https://demoqa.com/login')
    cy.get('#userName').type('testuser')
    cy.get('#password').type('Test@1234')
    cy.get('#login').click()
    cy.wait(5000)  // ❌ PROBLEM 2: Arbitrary wait
  })

  // ❌ PROBLEM 3: Depends on previous test's state
  it('should search book', () => {
    cy.visit('https://demoqa.com/books')
    cy.wait(3000)  // ❌ Arbitrary wait again
    cy.get('input').type('Git')  // ❌ PROBLEM 4: Fragile selector
    cy.wait(2000)
    // ❌ PROBLEM 5: Fragile DOM-based assertion
    cy.get('div > div > div > div > div > a').should('exist')
  })

  // ❌ PROBLEM 6: Hardcoded URL (should use baseUrl)
  it('should click book', () => {
    cy.visit('https://demoqa.com/books')
    cy.wait(3000)
    // ❌ PROBLEM 7: No wait for data to load
    cy.get('a').first().click()
    cy.wait(2000)
    cy.get('div').should('exist')  // ❌ PROBLEM 8: Meaningless assertion
  })
})
*/

// =============== AFTER: Refactored & Robust ===============

describe('Week 5 Exercise: Refactored Book Store Tests', () => {

  // ✅ FIX: Use beforeEach for test isolation
  beforeEach(() => {
    // ✅ FIX: Intercept API calls instead of arbitrary waits
    cy.intercept('GET', '**/BookStore/v1/Books').as('booksLoaded')
  })

  // ✅ FIX: Tests are independent - each handles its own auth
  context('Authentication', () => {

    it('should login with valid credentials', () => {
      // ✅ FIX: Use custom command
      cy.login('testuser', 'Test@1234')

      // ✅ FIX: Meaningful assertion
      cy.url().should('include', '/profile')
    })

    it('should handle invalid login', () => {
      cy.login('invalid', 'wrong')
      cy.get('#name').should('be.visible')
    })
  })

  context('Book Search', () => {

    beforeEach(() => {
      // ✅ FIX: Each test starts fresh
      cy.visit('/books')  // ✅ FIX: Use baseUrl
      cy.wait('@booksLoaded')  // ✅ FIX: Wait for actual API response
    })

    it('should search for a book by title', () => {
      // ✅ FIX: Use specific, stable selector
      cy.get('#searchBox').type('Git')

      // ✅ FIX: Retryable assertion (no arbitrary wait)
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })

    it('should filter results correctly', () => {
      cy.get('#searchBox').type('JavaScript')

      // ✅ FIX: Meaningful assertion with retry
      cy.get('.rt-tbody a')
        .should('have.length.greaterThan', 0)
        .first()
        .should('contain.text', 'JavaScript')
    })
  })

  context('Book Details', () => {

    beforeEach(() => {
      cy.visit('/books')
      cy.wait('@booksLoaded')
    })

    it('should navigate to book details and verify content', () => {
      // ✅ FIX: Wait for data before interacting
      cy.get('.rt-tbody a').should('have.length.greaterThan', 0)

      // ✅ FIX: Use specific text selector
      cy.contains('a', 'Git Pocket Guide').click()

      // ✅ FIX: Meaningful assertions on actual content
      cy.url().should('include', '/books?book=')
      cy.get('#title-wrapper .text-right').should('have.text', 'Git Pocket Guide')
      cy.get('#author-wrapper .text-right').should('not.be.empty')
      cy.get('#publisher-wrapper .text-right').should('not.be.empty')
    })

    it('should navigate back to book list', () => {
      cy.contains('a', 'Git Pocket Guide').click()
      cy.url().should('include', '/books?book=')

      // ✅ FIX: Use text-based selector for button
      cy.contains('Back To Book Store').click()

      // ✅ FIX: Verify navigation completed
      cy.url().should('eq', `${Cypress.config('baseUrl')}/books`)
      cy.get('#searchBox').should('be.visible')
    })
  })
})

// =============== REFACTORING CHECKLIST ===============
// The trainer should review with trainees:
//
// ✅ 1. Removed all cy.wait(milliseconds) - use cy.intercept + cy.wait('@alias')
// ✅ 2. Used baseUrl from config - no hardcoded URLs
// ✅ 3. Used stable selectors (#id, [data-testid]) - no fragile DOM paths
// ✅ 4. Each test is independent - can run in any order
// ✅ 5. Used beforeEach for shared setup
// ✅ 6. Used custom commands for repeated actions (login)
// ✅ 7. Meaningful assertions that verify actual behavior
// ✅ 8. Proper describe/context/it structure
// ✅ 9. Leveraged Cypress retry-ability (.should())
// ✅ 10. No shared state between tests
