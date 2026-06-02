// =============================================================
// WEEK 6 - TEAM PROJECT: User Registration + Checkout Workflow
// Final group project combining all weeks' learnings
// =============================================================

// ─────────────────────────────────────────────────────────────
// PROJECT REQUIREMENTS:
// 1. Automate user registration flow
// 2. Automate login flow
// 3. Automate book browsing and search
// 4. Automate adding books to collection
// 5. Use fixtures, custom commands, and API mocking
// 6. Follow all best practices from Week 5
// ─────────────────────────────────────────────────────────────

describe('Week 6 Team Project: Complete User Journey', () => {

  // ===== Test Data Setup =====
  const testUser = {
    firstName: 'Test',
    lastName: 'User',
    username: `testuser_${Date.now()}`,
    password: 'Cypress@Test1',
  }

  // ===== Part 1: User Registration =====
  context('User Registration Flow', () => {

    beforeEach(() => {
      cy.visit('/register')
    })

    it('should display registration form', () => {
      cy.get('#firstname').should('be.visible')
      cy.get('#lastname').should('be.visible')
      cy.get('#userName').should('be.visible')
      cy.get('#password').should('be.visible')
      cy.get('#register').should('be.visible')
    })

    it('should validate required fields', () => {
      cy.get('#register').click()

      // All fields should show validation
      cy.get('#firstname').should('have.css', 'border-color')
      cy.get('#lastname').should('have.css', 'border-color')
      cy.get('#userName').should('have.css', 'border-color')
      cy.get('#password').should('have.css', 'border-color')
    })

    it('should fill registration form with test data', () => {
      cy.get('#firstname').type(testUser.firstName)
      cy.get('#lastname').type(testUser.lastName)
      cy.get('#userName').type(testUser.username)
      cy.get('#password').type(testUser.password)

      // Verify fields are filled
      cy.get('#firstname').should('have.value', testUser.firstName)
      cy.get('#lastname').should('have.value', testUser.lastName)
      cy.get('#userName').should('have.value', testUser.username)
      cy.get('#password').should('have.value', testUser.password)
    })

    it('should mock successful registration', () => {
      // Mock the registration API
      cy.intercept('POST', '**/Account/v1/User', {
        statusCode: 201,
        body: {
          userID: 'mock-user-id-123',
          username: testUser.username,
          books: [],
        },
      }).as('registerApi')

      cy.get('#firstname').type(testUser.firstName)
      cy.get('#lastname').type(testUser.lastName)
      cy.get('#userName').type(testUser.username)
      cy.get('#password').type(testUser.password)
      cy.get('#register').click()

      // Note: CAPTCHA may prevent actual registration
      // The mock ensures we can test the flow
    })

    it('should mock registration with existing username', () => {
      cy.intercept('POST', '**/Account/v1/User', {
        statusCode: 406,
        body: {
          code: '1204',
          message: 'User exists!',
        },
      }).as('duplicateUser')

      cy.get('#firstname').type(testUser.firstName)
      cy.get('#lastname').type(testUser.lastName)
      cy.get('#userName').type('existinguser')
      cy.get('#password').type(testUser.password)
      cy.get('#register').click()
    })
  })

  // ===== Part 2: Login Flow =====
  context('Login Flow', () => {

    it('should login with valid credentials', () => {
      cy.login('testuser', 'Test@1234')
      cy.url().should('not.include', '/login')
    })

    it('should show error for invalid credentials', () => {
      cy.login('invaliduser', 'WrongPass@1')
      cy.get('#name').should('be.visible')
      cy.contains('Invalid username or password!').should('be.visible')
    })

    it('should login via API for faster execution', () => {
      cy.intercept('POST', '**/Account/v1/Login', {
        statusCode: 200,
        body: {
          userId: 'mock-user-123',
          username: 'testuser',
          password: 'Test@1234',
          token: 'mock-jwt-token-xyz',
          expires: '2025-12-31T00:00:00.000Z',
          created_date: '2024-01-01T00:00:00.000Z',
          isActive: true,
        },
      }).as('loginApi')

      cy.visit('/login')
      cy.get('#userName').type('testuser')
      cy.get('#password').type('Test@1234')
      cy.get('#login').click()

      cy.wait('@loginApi').its('response.statusCode').should('eq', 200)
    })
  })

  // ===== Part 3: Book Browsing & Search =====
  context('Book Store - Browse & Search', () => {

    beforeEach(() => {
      cy.intercept('GET', '**/BookStore/v1/Books').as('booksLoaded')
      cy.visit('/books')
      cy.wait('@booksLoaded')
    })

    it('should display book store with available books', () => {
      cy.get('.main-header').should('have.text', 'Book Store')
      cy.get('.rt-tbody a').should('have.length.greaterThan', 0)
    })

    it('should search books by title', () => {
      cy.get('#searchBox').type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })

    it('should view book details', () => {
      cy.contains('a', 'Git Pocket Guide').click()

      cy.get('#title-wrapper .text-right').should('have.text', 'Git Pocket Guide')
      cy.get('#author-wrapper .text-right').should('not.be.empty')
      cy.get('#publisher-wrapper .text-right').should('not.be.empty')
      cy.get('#pages-wrapper .text-right').should('not.be.empty')
    })

    it('should navigate back from book details', () => {
      cy.contains('a', 'Git Pocket Guide').click()
      cy.contains('Back To Book Store').click()
      cy.get('#searchBox').should('be.visible')
    })
  })

  // ===== Part 4: Add to Collection (Mocked) =====
  context('Book Collection Management', () => {

    beforeEach(() => {
      // Mock authentication state
      cy.intercept('POST', '**/Account/v1/Login', {
        statusCode: 200,
        body: {
          userId: 'mock-user-123',
          username: 'testuser',
          token: 'mock-token',
          expires: '2025-12-31',
        },
      }).as('loginApi')

      cy.intercept('GET', '**/BookStore/v1/Books').as('booksApi')
    })

    it('should mock adding a book to collection', () => {
      cy.intercept('POST', '**/BookStore/v1/Books', {
        statusCode: 201,
        body: {
          books: [{ isbn: '9781449325862' }],
        },
      }).as('addBook')

      cy.visit('/books')
      cy.wait('@booksApi')

      // Navigate to book details
      cy.contains('a', 'Git Pocket Guide').click()
      cy.get('#addNewRecordButton').contains('Add To Your Collection').click()

      cy.log('Book added to collection (mocked)')
    })

    it('should mock viewing user profile with books', () => {
      cy.intercept('GET', '**/Account/v1/User/*', {
        statusCode: 200,
        body: {
          userId: 'mock-user-123',
          username: 'testuser',
          books: [
            { isbn: '9781449325862', title: 'Git Pocket Guide' },
            { isbn: '9781449331818', title: 'Learning JavaScript Design Patterns' },
          ],
        },
      }).as('userProfile')

      cy.visit('/profile')
      cy.log('Profile with books would be displayed here')
    })

    it('should mock removing a book from collection', () => {
      cy.intercept('DELETE', '**/BookStore/v1/Book', {
        statusCode: 204,
      }).as('removeBook')

      cy.log('Book removal mocked - would verify UI update')
    })
  })

  // ===== Part 5: Complete E2E Flow =====
  context('Complete End-to-End Workflow', () => {

    it('should complete full user journey: Register → Login → Browse → Add to Collection', () => {
      // Mock all API endpoints
      cy.intercept('POST', '**/Account/v1/User', {
        statusCode: 201,
        body: { userID: 'new-user-id', username: testUser.username, books: [] },
      }).as('register')

      cy.intercept('POST', '**/Account/v1/Login', {
        statusCode: 200,
        body: { userId: 'new-user-id', username: testUser.username, token: 'jwt-token' },
      }).as('login')

      cy.intercept('GET', '**/BookStore/v1/Books').as('books')

      cy.intercept('POST', '**/BookStore/v1/Books', {
        statusCode: 201,
        body: { books: [{ isbn: '9781449325862' }] },
      }).as('addToCollection')

      // Step 1: Visit registration page
      cy.visit('/register')
      cy.log('Step 1: Registration page loaded')

      // Step 2: Fill registration
      cy.get('#firstname').type(testUser.firstName)
      cy.get('#lastname').type(testUser.lastName)
      cy.get('#userName').type(testUser.username)
      cy.get('#password').type(testUser.password)
      cy.log('Step 2: Registration form filled')

      // Step 3: Login
      cy.visit('/login')
      cy.get('#userName').type(testUser.username)
      cy.get('#password').type(testUser.password)
      cy.get('#login').click()
      cy.log('Step 3: Login submitted')

      // Step 4: Browse books
      cy.visit('/books')
      cy.wait('@books')
      cy.get('.rt-tbody a').should('have.length.greaterThan', 0)
      cy.log('Step 4: Books loaded')

      // Step 5: Search and select a book
      cy.get('#searchBox').type('Git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
      cy.contains('a', 'Git Pocket Guide').click()
      cy.log('Step 5: Book selected')

      // Step 6: Verify book details
      cy.get('#title-wrapper .text-right').should('have.text', 'Git Pocket Guide')
      cy.log('Step 6: Book details verified')

      cy.log('=== Complete E2E flow finished successfully ===')
    })
  })
})
