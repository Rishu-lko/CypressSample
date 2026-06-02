// =============================================================
// WEEK 1 - SUPPLEMENTARY: Basic Cypress Commands Reference
// This file demonstrates all fundamental commands
// =============================================================

describe('Week 1: Basic Cypress Commands Reference', () => {

  // ===== NAVIGATION COMMANDS =====
  context('Navigation Commands', () => {
    it('cy.visit() - Visit a page', () => {
      // Visit with base URL (from config)
      cy.visit('/books')

      // Visit with options
      cy.visit('/login', {
        timeout: 30000,
        failOnStatusCode: false,
      })
    })

    it('cy.go() - Navigate back and forward', () => {
      cy.visit('/books')
      cy.visit('/login')

      // Go back in browser history
      cy.go('back')
      cy.url().should('include', '/books')

      // Go forward
      cy.go('forward')
      cy.url().should('include', '/login')
    })

    it('cy.reload() - Reload the page', () => {
      cy.visit('/books')
      cy.reload()
      cy.url().should('include', '/books')
    })
  })

  // ===== QUERYING COMMANDS =====
  context('Querying Commands', () => {
    beforeEach(() => {
      cy.visit('/books')
    })

    it('cy.get() - Select elements by CSS selector', () => {
      // By ID
      cy.get('#searchBox')

      // By class
      cy.get('.header-wrapper')

      // By attribute
      cy.get('[placeholder="Type to search"]')

      // By tag
      cy.get('input')
    })

    it('cy.contains() - Find element by text content', () => {
      // Find any element with text
      cy.contains('Book Store')

      // Find specific element type with text
      cy.contains('span', 'Book Store')
    })

    it('cy.find() - Find descendant elements', () => {
      // Find within a parent element
      cy.get('.main-header').find('div')
    })

    it('cy.first() and cy.last() - Get first/last element', () => {
      cy.get('.rt-tr-group').first().should('exist')
      cy.get('.rt-tr-group').last().should('exist')
    })

    it('cy.eq() - Get element at specific index', () => {
      // Get the 3rd element (0-indexed)
      cy.get('.rt-tr-group').eq(2).should('exist')
    })
  })

  // ===== ACTION COMMANDS =====
  context('Action Commands', () => {
    beforeEach(() => {
      cy.visit('/login')
    })

    it('cy.type() - Type into an input', () => {
      // Basic typing
      cy.get('#userName').type('hello')

      // Type with special characters
      cy.get('#userName').clear().type('user{enter}')

      // Special keys: {enter}, {backspace}, {del}, {esc}, {tab}
    })

    it('cy.clear() - Clear an input field', () => {
      cy.get('#userName').type('something')
      cy.get('#userName').clear()
      cy.get('#userName').should('have.value', '')
    })

    it('cy.click() - Click an element', () => {
      cy.get('#login').click()

      // Click with options
      // cy.get('#element').click({ force: true })  // Force click even if hidden
      // cy.get('#element').click({ multiple: true }) // Click all matching elements
    })
  })

  // ===== ASSERTION EXAMPLES =====
  context('Common Assertions', () => {
    beforeEach(() => {
      cy.visit('/login')
    })

    it('Visibility assertions', () => {
      cy.get('#login').should('be.visible')
      // cy.get('#hidden-el').should('not.be.visible')
      // cy.get('#hidden-el').should('be.hidden')
    })

    it('Existence assertions', () => {
      cy.get('#login').should('exist')
      cy.get('#nonExistent').should('not.exist')
    })

    it('Text assertions', () => {
      cy.get('#login').should('contain.text', 'Login')
      cy.get('#login').should('have.text', 'Login')
    })

    it('Value assertions', () => {
      cy.get('#userName').type('hello')
      cy.get('#userName').should('have.value', 'hello')
    })

    it('CSS assertions', () => {
      cy.get('#login').should('have.css', 'background-color')
    })

    it('Length assertions', () => {
      cy.get('input').should('have.length.greaterThan', 0)
    })
  })
})
