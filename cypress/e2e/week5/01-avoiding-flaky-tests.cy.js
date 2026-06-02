// =============================================================
// WEEK 5 - MODULE: QUALITY & BEST PRACTICES
// Topic: Avoiding Flaky Tests
// Shows common causes of flakiness and how to fix them
// =============================================================

describe('Week 5: Avoiding Flaky Tests', () => {

  // ===== SECTION 1: Common Causes of Flakiness =====
  context('Common Flakiness Causes & Fixes', () => {

    // ─── PROBLEM 1: Hardcoded waits ───
    it('BAD: Using cy.wait() with hardcoded time', () => {
      cy.visit('/books')

      // ❌ BAD: Arbitrary wait - might be too short or too long
      // cy.wait(3000)
      // cy.get('.rt-tbody a').should('be.visible')

      // ✅ GOOD: Wait for specific condition
      cy.get('.rt-tbody a', { timeout: 10000 }).should('be.visible')
    })

    // ─── PROBLEM 2: Not waiting for network requests ───
    it('GOOD: Wait for API call instead of arbitrary timeout', () => {
      // ✅ GOOD: Intercept and wait for the actual API call
      cy.intercept('GET', '**/BookStore/v1/Books').as('booksLoaded')
      cy.visit('/books')
      cy.wait('@booksLoaded')

      // Now the data is guaranteed to be loaded
      cy.get('.rt-tbody a').should('have.length.greaterThan', 0)
    })

    // ─── PROBLEM 3: Element not actionable ───
    it('Handle elements that are not yet actionable', () => {
      cy.visit('/books')

      // ❌ BAD: Click immediately (might fail if element is covered/animating)
      // cy.get('#searchBox').click()

      // ✅ GOOD: Ensure element is ready
      cy.get('#searchBox')
        .should('be.visible')
        .and('not.be.disabled')
        .click()
    })

    // ─── PROBLEM 4: Race conditions with DOM updates ───
    it('Handle DOM that updates dynamically', () => {
      cy.visit('/books')

      // ❌ BAD: Get element then assert on stale reference
      // const $el = cy.get('.rt-tbody')
      // $el.should('contain', 'Git')

      // ✅ GOOD: Let Cypress retry the entire chain
      cy.get('#searchBox').type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
      // Cypress retries .should() until it passes or times out
    })

    // ─── PROBLEM 5: Shared state between tests ───
    it('GOOD: Each test should be independent', () => {
      // ✅ Tests should not depend on other tests running first
      // ✅ Use beforeEach for setup
      // ✅ Use cy.session() for login state
      // ✅ Clean up in afterEach if needed

      cy.visit('/books')
      cy.get('.main-header').should('contain.text', 'Book Store')
    })
  })

  // ===== SECTION 2: Retry-ability =====
  context('Understanding Cypress Retry-ability', () => {

    it('Commands that retry vs commands that do NOT retry', () => {
      cy.visit('/books')

      // RETRIES: Queries and assertions
      // cy.get() - retries until element found
      // cy.find() - retries
      // cy.contains() - retries
      // .should() - retries the entire chain

      // DOES NOT RETRY: Actions
      // .click() - does NOT retry
      // .type() - does NOT retry
      // .clear() - does NOT retry

      // ✅ Pattern: Query > Assert > Act
      cy.get('#searchBox')        // Retries until found
        .should('be.visible')     // Retries until visible
        .type('Git')              // Acts once visible

      cy.get('.rt-tbody')
        .should('contain.text', 'Git')  // Retries assertion
    })

    it('Avoid breaking the retry chain', () => {
      cy.visit('/books')

      // ❌ BAD: .then() breaks retry chain
      // cy.get('.rt-tbody').then(($el) => {
      //   expect($el).to.contain('Git')  // Won't retry!
      // })

      // ✅ GOOD: Use .should() for retryable assertions
      cy.get('#searchBox').type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })
  })

  // ===== SECTION 3: Stable Selectors =====
  context('Using Stable Selectors', () => {

    it('Selector stability ranking', () => {
      cy.visit('/books')

      // MOST STABLE → LEAST STABLE:
      // 1. data-testid="search-input"     (dedicated test attribute)
      // 2. #searchBox                      (ID - usually stable)
      // 3. [name="search"]                 (name attribute)
      // 4. [placeholder="Type to search"]  (semantic attribute)
      // 5. .form-control                   (class - may change)
      // 6. div > input:nth-child(2)        (DOM structure - fragile!)

      // ✅ GOOD
      cy.get('#searchBox').should('exist')

      // ❌ AVOID (if possible)
      // cy.get('div.books-wrapper > div > div > div.form-group > input')
    })
  })
})
