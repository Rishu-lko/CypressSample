// =============================================================
// WEEK 5 - Code Maintainability
// Page Object Model pattern & best practices
// =============================================================

// ─────────────────────────────────────────────────────────────
// TRAINER NOTE: While Cypress doesn't mandate POM,
// organizing selectors and actions into reusable objects
// greatly improves maintainability. Show both approaches.
// ─────────────────────────────────────────────────────────────

// ===== APPROACH 1: Page Object Pattern =====
// Define page objects as simple JavaScript objects/classes

const LoginPage = {
  // Selectors
  usernameInput: '#userName',
  passwordInput: '#password',
  loginButton: '#login',
  newUserButton: '#newUser',
  errorMessage: '#name',

  // Actions
  visit() {
    cy.visit('/login')
  },

  fillUsername(username) {
    cy.get(this.usernameInput).clear().type(username)
  },

  fillPassword(password) {
    cy.get(this.passwordInput).clear().type(password)
  },

  submit() {
    cy.get(this.loginButton).click()
  },

  login(username, password) {
    this.visit()
    this.fillUsername(username)
    this.fillPassword(password)
    this.submit()
  },

  // Assertions
  verifyErrorVisible() {
    cy.get(this.errorMessage).should('be.visible')
  },

  verifyOnLoginPage() {
    cy.url().should('include', '/login')
  },
}

const BookStorePage = {
  // Selectors
  searchBox: '#searchBox',
  bookLinks: '.rt-tbody a',
  tableRows: '.rt-tr-group',
  header: '.main-header',

  // Actions
  visit() {
    cy.visit('/books')
  },

  searchBook(term) {
    cy.get(this.searchBox).clear().type(term)
  },

  clearSearch() {
    cy.get(this.searchBox).clear()
  },

  clickBook(title) {
    cy.contains('a', title).click()
  },

  // Assertions
  verifyBookVisible(title) {
    cy.get(this.bookLinks).should('contain.text', title)
  },

  verifySearchResults(count) {
    cy.get(this.bookLinks).should('have.length', count)
  },

  verifyPageLoaded() {
    cy.get(this.header).should('contain.text', 'Book Store')
    cy.get(this.searchBox).should('be.visible')
  },
}

// ===== Using Page Objects in Tests =====
describe('Week 5: Code Maintainability - Page Object Pattern', () => {

  context('Login Tests using Page Object', () => {

    it('should login successfully', () => {
      LoginPage.login('testuser', 'Test@1234')
      cy.url().should('include', '/profile')
    })

    it('should show error for invalid credentials', () => {
      LoginPage.login('invalid', 'wrong')
      LoginPage.verifyErrorVisible()
      LoginPage.verifyOnLoginPage()
    })
  })

  context('Book Store Tests using Page Object', () => {

    beforeEach(() => {
      BookStorePage.visit()
    })

    it('should search for a book', () => {
      BookStorePage.searchBook('Git')
      BookStorePage.verifyBookVisible('Git')
    })

    it('should navigate to book details', () => {
      BookStorePage.clickBook('Git Pocket Guide')
      cy.url().should('include', '/books?book=')
    })

    it('should verify page is loaded', () => {
      BookStorePage.verifyPageLoaded()
    })
  })
})

// ===== APPROACH 2: App Actions (Cypress Recommended) =====
describe('Week 5: App Actions Pattern (Cypress Recommended)', () => {

  // Instead of POM, Cypress recommends "App Actions":
  // - Use custom commands for common actions
  // - Use cy.intercept() to control state
  // - Access app state directly when possible

  context('App Actions vs Page Objects', () => {

    it('App Action: Login via custom command', () => {
      // Custom command abstracts the login
      cy.login('testuser', 'Test@1234')
      cy.url().should('not.include', '/login')
    })

    it('App Action: Setup state via API', () => {
      // Skip UI, set state directly via API
      cy.loginViaApi()
      cy.visit('/profile')
      cy.url().should('include', '/profile')
    })
  })
})

// ===== SECTION: DRY Principles =====
describe('Week 5: DRY (Don\'t Repeat Yourself)', () => {

  // ✅ GOOD: Shared setup in beforeEach
  beforeEach(() => {
    cy.intercept('GET', '**/BookStore/v1/Books').as('booksApi')
    cy.visit('/books')
    cy.wait('@booksApi')
  })

  // ✅ GOOD: Helper functions for repeated patterns
  const verifyBookInTable = (title) => {
    cy.get('.rt-tbody').should('contain.text', title)
  }

  it('should display Git Pocket Guide', () => {
    verifyBookInTable('Git Pocket Guide')
  })

  it('should display Learning JavaScript Design Patterns', () => {
    verifyBookInTable('Learning JavaScript Design Patterns')
  })

  it('should search and verify results', () => {
    cy.get('#searchBox').type('Git')
    verifyBookInTable('Git')
  })
})
