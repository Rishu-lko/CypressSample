// =============================================================
// WEEK 4 - MODULE: ADVANCED TOPICS
// Topic: Custom Commands
// Demonstrates creating and using reusable custom commands
// =============================================================

// NOTE: Custom commands are defined in cypress/support/commands.js
// This file shows how to USE them and explains the patterns

describe('Week 4: Custom Commands', () => {

  // ===== SECTION 1: Using Custom Commands =====
  context('Using Custom Login Command', () => {

    it('should login using custom command', () => {
      // Instead of repeating login steps in every test:
      // cy.visit('/login')
      // cy.get('#userName').type('testuser')
      // cy.get('#password').type('Test@1234')
      // cy.get('#login').click()

      // Use the custom command (defined in commands.js):
      cy.login('testuser', 'Test@1234')

      // Verify login success
      cy.url().should('not.include', '/login')
    })

    it('should login using default credentials from env', () => {
      // Custom command uses Cypress.env() defaults when no args provided
      cy.login()

      cy.url().should('not.include', '/login')
    })

    it('should login via API for faster tests', () => {
      // API login bypasses the UI - much faster!
      cy.loginViaApi('testuser', 'Test@1234')

      // After API login, visit a protected page directly
      cy.visit('/profile')
      cy.url().should('include', '/profile')
    })
  })

  // ===== SECTION 2: Creating Custom Commands Patterns =====
  context('Custom Command Patterns', () => {

    it('demonstrates parent command (no previous subject)', () => {
      // Parent commands start a new chain
      // Example: cy.login() - doesn't need a previous element

      // Custom command definition pattern:
      // Cypress.Commands.add('commandName', (arg1, arg2) => {
      //   // command implementation
      // })

      cy.login()
    })

    it('demonstrates child command (requires previous subject)', () => {
      // Child commands work on a previous subject
      // Example: cy.get('button').shouldBeVisible()

      // Custom command definition pattern:
      // Cypress.Commands.add('shouldBeVisible', { prevSubject: true }, (subject) => {
      //   cy.wrap(subject).should('be.visible').and('not.be.disabled')
      // })

      cy.visit('/login')
      cy.get('#login').shouldBeVisible()
    })

    it('demonstrates dual command (works with or without subject)', () => {
      // Dual commands can work both ways
      // Cypress.Commands.add('myCommand', { prevSubject: 'optional' }, (subject, arg) => {
      //   if (subject) { /* has previous subject */ }
      //   else { /* no previous subject */ }
      // })

      cy.visit('/login')
      cy.waitForPageLoad()
    })
  })

  // ===== SECTION 3: Practical Custom Command Examples =====
  context('Practical Custom Command Examples', () => {

    it('Example: Custom command for form filling', () => {
      // TRAINER NOTE: Add this to commands.js for the exercise
      // Cypress.Commands.add('fillForm', (formData) => {
      //   Object.entries(formData).forEach(([selector, value]) => {
      //     cy.get(selector).clear().type(value)
      //   })
      // })

      cy.visit('/login')

      // Using individual commands (this would be the custom command internally)
      const formData = {
        '#userName': 'testuser',
        '#password': 'Test@1234',
      }

      Object.entries(formData).forEach(([selector, value]) => {
        cy.get(selector).clear().type(value)
      })
    })

    it('Example: Custom command for table search', () => {
      // TRAINER NOTE: Useful custom command for table operations
      // Cypress.Commands.add('searchInTable', (searchTerm) => {
      //   cy.get('#searchBox').clear().type(searchTerm)
      //   cy.get('.rt-tbody').should('contain.text', searchTerm)
      // })

      cy.visit('/books')
      cy.get('#searchBox').clear().type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })
  })

  // ===== SECTION 4: Overwriting Existing Commands =====
  context('Overwriting Commands', () => {

    it('demonstrates overwriting cy.visit for logging', () => {
      // You can overwrite existing Cypress commands:
      // Cypress.Commands.overwrite('visit', (originalFn, url, options) => {
      //   cy.log(`Navigating to: ${url}`)
      //   return originalFn(url, options)
      // })

      // This adds logging to every cy.visit() call
      cy.visit('/books')
      cy.log('Overwriting commands adds cross-cutting concerns')
    })
  })
})
