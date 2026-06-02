// =============================================================
// WEEK 3 - HANDS-ON EXERCISE
// Automate checkout flow using fixture data and user profiles
// =============================================================

describe('Week 3 Exercise: Checkout Flow with Multiple Profiles', () => {

  // Load all required fixtures
  beforeEach(() => {
    cy.fixture('users.json').as('users')
    cy.fixture('checkout.json').as('checkoutData')
    cy.fixture('books.json').as('books')
  })

  // ===== Exercise Part 1: Login with different user profiles =====
  context('Part 1: Multi-Profile Login', () => {

    it('should login with valid user from fixture', function () {
      cy.visit('/login')

      cy.get('@users').then((users) => {
        cy.get('#userName').type(users.validUser.username)
        cy.get('#password').type(users.validUser.password)
        cy.get('#login').click()

        // Verify login redirect
        cy.url().should('not.include', '/login')
      })
    })

    it('should fail login with invalid user from fixture', function () {
      cy.visit('/login')

      cy.get('@users').then((users) => {
        cy.get('#userName').type(users.invalidUser.username)
        cy.get('#password').type(users.invalidUser.password)
        cy.get('#login').click()

        // Should stay on login page with error
        cy.url().should('include', '/login')
        cy.get('#name').should('be.visible')
      })
    })
  })

  // ===== Exercise Part 2: Browse and select books =====
  context('Part 2: Book Selection from Fixture Data', () => {

    it('should verify books from fixture exist in store', function () {
      cy.visit('/books')

      cy.get('@books').then((books) => {
        // Verify first book from fixture is displayed
        cy.contains(books[0].title).should('be.visible')
      })
    })

    it('should search for each book in fixture data', function () {
      cy.visit('/books')

      cy.get('@books').then((books) => {
        books.forEach((book) => {
          cy.get('#searchBox').clear().type(book.title)
          cy.get('.rt-tbody').should('contain.text', book.title)
          cy.log(`✓ Found: ${book.title}`)
        })
      })
    })

    it('should verify book details match fixture data', function () {
      cy.visit('/books')

      cy.get('@books').then((books) => {
        const book = books[0] // Test first book

        // Click on the book
        cy.contains('a', book.title).click()

        // Verify details match fixture
        cy.get('#title-wrapper .text-right')
          .should('contain.text', book.title)

        cy.get('#author-wrapper .text-right')
          .should('contain.text', book.author)

        cy.get('#publisher-wrapper .text-right')
          .should('contain.text', book.publisher)
      })
    })
  })

  // ===== Exercise Part 3: Checkout flow with address data =====
  context('Part 3: Checkout with Address Data', () => {

    it('should use shipping address from fixture', function () {
      cy.get('@checkoutData').then((checkout) => {
        const { shippingAddress } = checkout

        // Navigate to a form (using DemoQA's practice form as example)
        cy.visit('/automation-practice-form')

        // Fill form with fixture data
        cy.get('#firstName').type(shippingAddress.firstName)
        cy.get('#lastName').type(shippingAddress.lastName)

        // Verify form values
        cy.get('#firstName').should('have.value', shippingAddress.firstName)
        cy.get('#lastName').should('have.value', shippingAddress.lastName)

        cy.log(`Address: ${shippingAddress.address}, ${shippingAddress.city}`)
      })
    })
  })

  // ===== Exercise Part 4: Data-Driven Checkout Scenarios =====
  context('Part 4: Data-Driven Checkout Scenarios', () => {

    // Load scenarios from fixture
    const runCheckoutScenario = (scenario) => {
      cy.log(`=== Scenario: ${scenario.scenario} ===`)
      cy.log(`User: ${scenario.user.username}`)
      cy.log(`Items: ${scenario.items.join(', ')}`)

      // Step 1: Login
      cy.visit('/login')
      cy.get('#userName').type(scenario.user.username)
      cy.get('#password').type(scenario.user.password)
      cy.get('#login').click()

      // Step 2: Navigate to book store
      cy.visit('/books')

      // Step 3: Search for each item
      scenario.items.forEach((item) => {
        cy.get('#searchBox').clear().type(item)
        cy.log(`Searching for: ${item}`)
      })
    }

    it('should run checkout scenarios from fixture file', () => {
      cy.fixture('checkout-scenarios.json').then((scenarios) => {
        // Run the first scenario as demo
        const scenario = scenarios[0]
        runCheckoutScenario(scenario)
      })
    })
  })
})
