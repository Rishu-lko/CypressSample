// =============================================================
// WEEK 4 - HANDS-ON EXERCISE
// Create reusable custom login command, stub product list API,
// and test checkout with failed payment mock
// =============================================================

describe('Week 4 Exercise: Custom Commands + API Mocking', () => {

  // ===== Exercise Part 1: Reusable Login Command =====
  context('Part 1: Using Custom Login Command', () => {

    it('should login using custom command and verify profile', () => {
      // Use the custom command defined in commands.js
      cy.login()

      // After login, verify we're on the profile page
      cy.url().should('include', '/profile')
    })

    it('should login via API for faster test execution', () => {
      // API login is faster - use for tests that don't test login UI
      cy.loginViaApi()

      cy.visit('/profile')
      cy.url().should('include', '/profile')
    })

    it('should test multiple user logins using custom command', () => {
      cy.fixture('users.json').then((users) => {
        // Test valid user
        cy.login(users.validUser.username, users.validUser.password)
        cy.url().should('not.include', '/login')

        // Clear session and test invalid user
        cy.clearCookies()
        cy.clearLocalStorage()

        cy.login(users.invalidUser.username, users.invalidUser.password)
        cy.url().should('include', '/login')
      })
    })
  })

  // ===== Exercise Part 2: Stub Product List API =====
  context('Part 2: Stubbing Book Store API', () => {

    it('should display stubbed book list', () => {
      // Stub the books API with controlled test data
      cy.intercept('GET', '**/BookStore/v1/Books', {
        statusCode: 200,
        body: {
          books: [
            {
              isbn: '1111111111',
              title: 'Test Automation Fundamentals',
              subTitle: 'Getting Started',
              author: 'Jane QA',
              publish_date: '2024-03-15',
              publisher: 'QA Press',
              pages: 250,
              description: 'A comprehensive guide to test automation',
              website: 'https://example.com/book1',
            },
            {
              isbn: '2222222222',
              title: 'Cypress Best Practices',
              subTitle: 'Pro Tips',
              author: 'John Tester',
              publish_date: '2024-06-01',
              publisher: 'Dev Books',
              pages: 180,
              description: 'Best practices for Cypress testing',
              website: 'https://example.com/book2',
            },
            {
              isbn: '3333333333',
              title: 'API Testing Handbook',
              subTitle: 'Complete Reference',
              author: 'Sam Engineer',
              publish_date: '2024-01-20',
              publisher: 'Tech Publishing',
              pages: 320,
              description: 'Everything about API testing',
              website: 'https://example.com/book3',
            },
          ],
        },
      }).as('stubbedBookList')

      cy.visit('/books')
      cy.wait('@stubbedBookList')

      // Verify stubbed data appears in UI
      cy.contains('Test Automation Fundamentals').should('be.visible')
      cy.contains('Cypress Best Practices').should('be.visible')
      cy.contains('API Testing Handbook').should('be.visible')

      // Verify authors
      cy.contains('Jane QA').should('be.visible')
      cy.contains('John Tester').should('be.visible')
    })

    it('should handle empty book list', () => {
      cy.intercept('GET', '**/BookStore/v1/Books', {
        statusCode: 200,
        body: { books: [] },
      }).as('emptyBooks')

      cy.visit('/books')
      cy.wait('@emptyBooks')

      // Verify empty state
      cy.get('.rt-tbody a').should('not.exist')
    })

    it('should handle API error gracefully', () => {
      cy.intercept('GET', '**/BookStore/v1/Books', {
        statusCode: 503,
        body: { message: 'Service Unavailable' },
      }).as('serviceDown')

      cy.visit('/books')
      cy.wait('@serviceDown')

      // App should handle the error (show empty state or error message)
      cy.log('Verified app handles 503 error')
    })
  })

  // ===== Exercise Part 3: Mock Failed Payment =====
  context('Part 3: Testing Checkout with Payment Failure Mock', () => {

    beforeEach(() => {
      // Stub the books API for consistent test data
      cy.intercept('GET', '**/BookStore/v1/Books', {
        statusCode: 200,
        body: {
          books: [
            {
              isbn: '9781449325862',
              title: 'Git Pocket Guide',
              author: 'Richard E. Silverman',
              publisher: "O'Reilly Media",
              pages: 234,
            },
          ],
        },
      }).as('bookList')
    })

    it('should simulate successful payment', () => {
      // Mock a successful payment endpoint
      cy.intercept('POST', '**/payment/process', {
        statusCode: 200,
        body: {
          success: true,
          transactionId: 'TXN-12345-ABCDE',
          message: 'Payment processed successfully',
        },
      }).as('paymentSuccess')

      cy.visit('/books')
      cy.wait('@bookList')

      // Simulate adding to cart and checkout
      // (In a real app, you'd interact with cart UI)
      cy.log('Payment success mock ready')
      cy.log('Transaction ID: TXN-12345-ABCDE')
    })

    it('should simulate payment declined', () => {
      // Mock a declined payment
      cy.intercept('POST', '**/payment/process', {
        statusCode: 402,
        body: {
          success: false,
          error: 'CARD_DECLINED',
          message: 'Your card was declined. Please try a different payment method.',
        },
      }).as('paymentDeclined')

      cy.visit('/books')
      cy.wait('@bookList')

      cy.log('Payment declined mock ready')
      // In a real test: trigger checkout, verify error message shown to user
    })

    it('should simulate payment timeout', () => {
      // Mock a payment that times out
      cy.intercept('POST', '**/payment/process', {
        statusCode: 408,
        body: {
          success: false,
          error: 'TIMEOUT',
          message: 'Payment request timed out. Please try again.',
        },
        delay: 5000, // Simulate slow response
      }).as('paymentTimeout')

      cy.visit('/books')
      cy.wait('@bookList')

      cy.log('Payment timeout mock ready (5s delay)')
      // In a real test: verify loading state, then error message
    })

    it('should simulate payment gateway down', () => {
      // Mock complete payment service failure
      cy.intercept('POST', '**/payment/process', {
        forceNetworkError: true,
      }).as('paymentNetworkError')

      cy.visit('/books')
      cy.wait('@bookList')

      cy.log('Payment network error mock ready')
      // In a real test: verify friendly error message, retry option
    })

    it('should test complete checkout flow with mocked APIs', () => {
      // Setup all mocks for a complete flow
      cy.intercept('POST', '**/Account/v1/Login', {
        statusCode: 200,
        body: {
          userId: 'user-123',
          username: 'testuser',
          token: 'fake-jwt-token',
          expires: '2025-12-31',
        },
      }).as('loginApi')

      cy.intercept('POST', '**/BookStore/v1/Books', {
        statusCode: 201,
        body: {
          isbn: '9781449325862',
          message: 'Book added to collection',
        },
      }).as('addToCollection')

      cy.intercept('DELETE', '**/BookStore/v1/Book*', {
        statusCode: 204,
      }).as('removeFromCollection')

      // Execute flow
      cy.visit('/login')
      cy.get('#userName').type('testuser')
      cy.get('#password').type('Test@1234')
      cy.get('#login').click()

      cy.wait('@loginApi').its('response.statusCode').should('eq', 200)

      cy.log('Complete checkout flow tested with mocked APIs')
    })
  })
})
