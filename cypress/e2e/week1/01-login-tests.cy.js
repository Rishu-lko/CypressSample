// =============================================================
// WEEK 1 - MODULE: FOUNDATIONS
// Topic: Introduction to Cypress, Basic Commands & Assertions
// Exercise: Build a basic login test suite with positive and
//           negative cases
// =============================================================

// ─────────────────────────────────────────────────────────────
// TRAINER NOTES:
// - Start by explaining what Cypress is (JS-based E2E testing framework)
// - Show the Test Runner UI: cy.open
// - Explain the structure: describe > context > it
// - Demo live with the Test Runner
// ─────────────────────────────────────────────────────────────

describe('Week 1: Login Page Test Suite', () => {
  // beforeEach runs before every test - good for setup
  beforeEach(() => {
    // cy.visit() - navigates to a URL
    // Using baseUrl from cypress.config.js + path
    cy.visit('/login')
  })

  // ===== SECTION 1: Basic Navigation & Page Verification =====
  context('Page Load Verification', () => {
    it('should load the login page successfully', () => {
      // cy.url() - gets the current URL
      cy.url().should('include', '/login')

      // cy.title() - gets the page title
      cy.title().should('not.be.empty')
    })

    it('should display the login form elements', () => {
      // cy.get() - selects elements using CSS selectors
      cy.get('#userName').should('be.visible')
      cy.get('#password').should('be.visible')
      cy.get('#login').should('be.visible')

      // cy.contains() - finds elements containing specific text
      cy.contains('Login').should('be.visible')
      cy.contains('Welcome').should('exist')
    })

    it('should display the registration link', () => {
      // cy.get() with different selector strategies
      cy.get('#newUser').should('be.visible')
      cy.contains('New User').should('exist')
    })
  })

  // ===== SECTION 2: Positive Test Cases =====
  context('Positive Login Scenarios', () => {
    it('should login successfully with valid credentials', () => {
      // cy.get().type() - types text into an input field
      cy.get('#userName').type('testuser')
      cy.get('#password').type('Test@1234')

      // cy.get().click() - clicks an element
      cy.get('#login').click()

      // Assertion: After login, user should be redirected
      // .should() - makes an assertion
      cy.url().should('include', '/profile')
    })

    it('should allow typing in username field', () => {
      const username = 'myTestUser'

      cy.get('#userName').type(username)

      // .should('have.value') - checks input value
      cy.get('#userName').should('have.value', username)
    })

    it('should mask the password field', () => {
      cy.get('#password')
        .should('have.attr', 'type', 'password')
        .type('secretPassword')
        .should('have.value', 'secretPassword')
    })
  })

  // ===== SECTION 3: Negative Test Cases =====
  context('Negative Login Scenarios', () => {
    it('should show error for invalid username', () => {
      cy.get('#userName').type('invalidUser123')
      cy.get('#password').type('WrongPass@123')
      cy.get('#login').click()

      // Check for error message
      cy.get('#name').should('be.visible')
      cy.contains('Invalid username or password!').should('be.visible')
    })

    it('should show error for empty username', () => {
      // Leave username empty, fill password
      cy.get('#password').type('Test@1234')
      cy.get('#login').click()

      // Check validation - required field
      cy.get('#userName').should('have.css', 'border-color')
    })

    it('should show error for empty password', () => {
      cy.get('#userName').type('testuser')
      // Leave password empty
      cy.get('#login').click()

      // Check validation
      cy.get('#password').should('have.css', 'border-color')
    })

    it('should show error for both fields empty', () => {
      cy.get('#login').click()

      // Both fields should show validation
      cy.get('#userName').should('have.css', 'border-color')
      cy.get('#password').should('have.css', 'border-color')
    })
  })

  // ===== SECTION 4: Basic Assertions Demo =====
  context('Assertions Examples', () => {
    it('demonstrates .should() assertions', () => {
      // Text content assertions
      cy.contains('Login').should('be.visible')

      // CSS assertions
      cy.get('#login').should('have.css', 'cursor')

      // Attribute assertions
      cy.get('#userName').should('have.attr', 'placeholder')

      // Chained assertions
      cy.get('#login')
        .should('be.visible')
        .and('not.be.disabled')
        .and('contain.text', 'Login')
    })

    it('demonstrates expect() assertions (BDD style)', () => {
      cy.get('#userName').then(($el) => {
        // Using expect() - BDD style assertion
        expect($el).to.be.visible
        expect($el).to.have.attr('type', 'text')
        expect($el.val()).to.equal('')
      })
    })

    it('demonstrates .should() with callback', () => {
      cy.get('#login').should(($btn) => {
        // Custom assertion logic inside callback
        const text = $btn.text()
        expect(text).to.match(/Login/i)
      })
    })
  })
})
