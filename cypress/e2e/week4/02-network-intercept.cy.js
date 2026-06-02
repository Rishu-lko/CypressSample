// =============================================================
// WEEK 4 - Network Requests & API Mocking
// Topic: cy.intercept(), stubbing APIs, mocking responses
// =============================================================

describe('Week 4: Network Requests with cy.intercept()', () => {

  // ===== SECTION 1: Intercepting & Observing Requests =====
  context('Observing Network Requests', () => {

    it('should intercept and wait for API calls', () => {
      // Set up intercept BEFORE the action that triggers the request
      cy.intercept('GET', '**/BookStore/v1/Books').as('getBooks')

      cy.visit('/books')

      // Wait for the API call to complete
      cy.wait('@getBooks').then((interception) => {
        // Inspect the response
        cy.log(`Status: ${interception.response.statusCode}`)
        cy.log(`Books count: ${interception.response.body.books.length}`)

        // Assert on the response
        expect(interception.response.statusCode).to.equal(200)
        expect(interception.response.body.books).to.have.length.greaterThan(0)
      })
    })

    it('should intercept POST requests', () => {
      // Intercept login API call
      cy.intercept('POST', '**/Account/v1/Login').as('loginRequest')

      cy.visit('/login')
      cy.get('#userName').type('testuser')
      cy.get('#password').type('Test@1234')
      cy.get('#login').click()

      // Wait and verify the request was made
      cy.wait('@loginRequest').then((interception) => {
        // Verify request body
        expect(interception.request.body).to.have.property('userName', 'testuser')
        expect(interception.request.body).to.have.property('password', 'Test@1234')

        // Verify response
        cy.log(`Response status: ${interception.response.statusCode}`)
      })
    })

    it('should intercept with route matching patterns', () => {
      // Match any GET request to the books API
      cy.intercept({
        method: 'GET',
        url: '**/BookStore/v1/Books',
      }).as('booksApi')

      // Match with query parameters
      cy.intercept({
        method: 'GET',
        url: '**/BookStore/v1/Book*',
        query: { ISBN: '*' },
      }).as('singleBook')

      cy.visit('/books')
      cy.wait('@booksApi')
    })
  })

  // ===== SECTION 2: Stubbing/Mocking API Responses =====
  context('Stubbing API Responses', () => {

    it('should stub books API with custom response', () => {
      // Return fake data instead of real API response
      cy.intercept('GET', '**/BookStore/v1/Books', {
        statusCode: 200,
        body: {
          books: [
            {
              isbn: '9999999999',
              title: 'Cypress Testing Mastery',
              subTitle: 'A Complete Guide',
              author: 'Training Team',
              publish_date: '2024-01-01',
              publisher: 'Test Publisher',
              pages: 350,
              description: 'Learn Cypress from scratch',
              website: 'https://cypress.io',
            },
            {
              isbn: '8888888888',
              title: 'Advanced Automation Patterns',
              subTitle: 'Best Practices',
              author: 'QA Expert',
              publish_date: '2024-06-01',
              publisher: 'Tech Books',
              pages: 200,
              description: 'Advanced patterns for test automation',
              website: 'https://example.com',
            },
          ],
        },
      }).as('stubbedBooks')

      cy.visit('/books')
      cy.wait('@stubbedBooks')

      // Verify the UI shows our stubbed data
      cy.contains('Cypress Testing Mastery').should('be.visible')
      cy.contains('Advanced Automation Patterns').should('be.visible')
    })

    it('should stub API with fixture file', () => {
      // Use fixture file as response body
      cy.intercept('GET', '**/BookStore/v1/Books', {
        fixture: 'books.json',
      }).as('booksFromFixture')

      cy.visit('/books')
      cy.wait('@booksFromFixture')
    })

    it('should stub with delay to test loading states', () => {
      // Simulate slow network
      cy.intercept('GET', '**/BookStore/v1/Books', {
        statusCode: 200,
        body: { books: [] },
        delay: 3000, // 3 second delay
      }).as('slowBooks')

      cy.visit('/books')

      // During the delay, you could test loading indicators
      // cy.get('.loading-spinner').should('be.visible')

      cy.wait('@slowBooks')
    })
  })

  // ===== SECTION 3: Mocking Error Responses =====
  context('Mocking API Errors', () => {

    it('should mock a 500 server error', () => {
      cy.intercept('GET', '**/BookStore/v1/Books', {
        statusCode: 500,
        body: {
          code: '500',
          message: 'Internal Server Error',
        },
      }).as('serverError')

      cy.visit('/books')
      cy.wait('@serverError')

      // Verify app handles error gracefully
      // The specific assertion depends on how the app handles errors
      cy.log('App should show error state or empty state')
    })

    it('should mock a 401 unauthorized error', () => {
      cy.intercept('POST', '**/Account/v1/Login', {
        statusCode: 401,
        body: {
          code: '1200',
          message: 'Invalid username or password!',
        },
      }).as('loginFailed')

      cy.visit('/login')
      cy.get('#userName').type('anyuser')
      cy.get('#password').type('anypassword')
      cy.get('#login').click()

      cy.wait('@loginFailed')

      // Verify error handling in UI
      cy.get('#name').should('be.visible')
    })

    it('should mock a 404 not found', () => {
      cy.intercept('GET', '**/BookStore/v1/Book?ISBN=*', {
        statusCode: 404,
        body: {
          code: '1205',
          message: 'ISBN supplied is not available in Books Collection!',
        },
      }).as('bookNotFound')

      // This would be triggered when navigating to a non-existent book
      cy.log('404 mock is ready for book detail page')
    })

    it('should mock network failure', () => {
      // Simulate complete network failure
      cy.intercept('GET', '**/BookStore/v1/Books', {
        forceNetworkError: true,
      }).as('networkError')

      cy.visit('/books', { failOnStatusCode: false })

      // App should handle network errors gracefully
      cy.log('Network error simulated')
    })
  })

  // ===== SECTION 4: Modifying Requests & Responses =====
  context('Modifying Requests and Responses', () => {

    it('should modify request headers', () => {
      cy.intercept('GET', '**/BookStore/v1/Books', (req) => {
        // Add custom header
        req.headers['X-Custom-Header'] = 'cypress-test'
        req.headers['Authorization'] = 'Bearer fake-token-12345'
      }).as('modifiedRequest')

      cy.visit('/books')
      cy.wait('@modifiedRequest').then((interception) => {
        expect(interception.request.headers['x-custom-header']).to.equal('cypress-test')
      })
    })

    it('should modify response body', () => {
      cy.intercept('GET', '**/BookStore/v1/Books', (req) => {
        req.continue((res) => {
          // Modify the response before it reaches the browser
          if (res.body && res.body.books) {
            // Add a fake book to the response
            res.body.books.push({
              isbn: '0000000000',
              title: 'Injected Test Book',
              author: 'Cypress',
              publisher: 'Test',
            })
          }
          res.send()
        })
      }).as('modifiedResponse')

      cy.visit('/books')
      cy.wait('@modifiedResponse')
    })

    it('should conditionally stub based on request', () => {
      cy.intercept('GET', '**/BookStore/v1/Book*', (req) => {
        if (req.url.includes('ISBN=9781449325862')) {
          // Stub specific book
          req.reply({
            statusCode: 200,
            body: {
              isbn: '9781449325862',
              title: 'Stubbed Book Title',
              author: 'Stubbed Author',
            },
          })
        }
        // Other requests pass through normally
      }).as('conditionalStub')
    })
  })

  // ===== SECTION 5: Spy vs Stub Pattern =====
  context('Spy vs Stub', () => {

    it('SPY: Observe without modifying (pass-through)', () => {
      // Spy: just watch the request/response without changing anything
      cy.intercept('GET', '**/BookStore/v1/Books').as('booksSpy')

      cy.visit('/books')

      cy.wait('@booksSpy').then((interception) => {
        // We can inspect but the real response was used
        cy.log(`Real response status: ${interception.response.statusCode}`)
        cy.log(`Real books count: ${interception.response.body.books.length}`)
      })
    })

    it('STUB: Replace the real response with fake data', () => {
      // Stub: replace the response entirely
      cy.intercept('GET', '**/BookStore/v1/Books', {
        body: { books: [{ title: 'Fake Book', author: 'Fake Author' }] },
      }).as('booksStub')

      cy.visit('/books')

      cy.wait('@booksStub').then((interception) => {
        // Response is our stubbed data
        expect(interception.response.body.books[0].title).to.equal('Fake Book')
      })
    })
  })
})
