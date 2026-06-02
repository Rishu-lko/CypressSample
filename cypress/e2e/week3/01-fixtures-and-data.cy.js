// =============================================================
// WEEK 3 - MODULE: DATA & FIXTURES
// Topic: Fixtures, Test Data Management, Data-Driven Testing
// Exercise: Automate checkout flow using fixture data
// =============================================================

describe('Week 3: Fixtures & Test Data Management', () => {

  // ===== SECTION 1: Loading Fixtures =====
  context('Loading Fixture Files', () => {

    it('Method 1: cy.fixture() with .then()', () => {
      // Load fixture data and use it in test
      cy.fixture('users.json').then((users) => {
        cy.visit('/login')
        cy.get('#userName').type(users.validUser.username)
        cy.get('#password').type(users.validUser.password)
        cy.get('#login').click()
      })
    })

    it('Method 2: cy.fixture() with alias (@)', () => {
      // Create an alias for the fixture
      cy.fixture('users.json').as('userData')

      cy.visit('/login')

      // Use the alias with .then()
      cy.get('@userData').then((users) => {
        cy.get('#userName').type(users.validUser.username)
        cy.get('#password').type(users.validUser.password)
        cy.get('#login').click()
      })
    })

    it('Method 3: Load fixture in beforeEach with this context', function () {
      // NOTE: Must use function() not arrow => for 'this' context
      cy.fixture('users.json').then((data) => {
        this.users = data
      })

      cy.visit('/login')

      // Access via this.users
      cy.then(() => {
        cy.get('#userName').type(this.users.validUser.username)
        cy.get('#password').type(this.users.validUser.password)
      })
    })

    it('Method 4: Load multiple fixtures', () => {
      // Load multiple fixture files
      cy.fixture('users.json').as('users')
      cy.fixture('checkout.json').as('checkout')

      cy.get('@users').then((users) => {
        cy.log(`User: ${users.validUser.username}`)
      })

      cy.get('@checkout').then((checkout) => {
        cy.log(`Ship to: ${checkout.shippingAddress.city}`)
      })
    })
  })

  // ===== SECTION 2: Data-Driven Testing =====
  context('Data-Driven Testing', () => {

    // Load test data before tests
    const loginTestData = [
      { description: 'valid user', username: 'testuser', password: 'Test@1234', shouldPass: true },
      { description: 'invalid password', username: 'testuser', password: 'wrong', shouldPass: false },
      { description: 'invalid username', username: 'nouser', password: 'Test@1234', shouldPass: false },
      { description: 'empty credentials', username: '', password: '', shouldPass: false },
    ]

    // Iterate over test data to create multiple test cases
    loginTestData.forEach((testCase) => {
      it(`should handle login for: ${testCase.description}`, () => {
        cy.visit('/login')

        if (testCase.username) {
          cy.get('#userName').type(testCase.username)
        }
        if (testCase.password) {
          cy.get('#password').type(testCase.password)
        }

        cy.get('#login').click()

        if (testCase.shouldPass) {
          cy.url().should('include', '/profile')
        } else {
          // Should stay on login or show error
          cy.url().should('include', '/login')
        }
      })
    })
  })

  // ===== SECTION 3: Data-Driven with Fixture File =====
  context('Data-Driven Testing with Fixture Files', () => {

    // Load fixture data for data-driven tests
    before(() => {
      cy.fixture('checkout-scenarios.json').as('scenarios')
    })

    it('should process multiple checkout scenarios from fixture', function () {
      // Access scenarios via alias
      cy.fixture('checkout-scenarios.json').then((scenarios) => {
        scenarios.forEach((scenario) => {
          cy.log(`--- Testing: ${scenario.scenario} ---`)
          cy.log(`User: ${scenario.user.username}`)
          cy.log(`Items: ${scenario.items.join(', ')}`)
          cy.log(`Expected Total: ${scenario.expectedTotal}`)

          // In a real test, you would:
          // 1. Login with scenario.user
          // 2. Add scenario.items to cart
          // 3. Verify scenario.expectedTotal
        })
      })
    })
  })

  // ===== SECTION 4: Generating Test Data =====
  context('Generating Dynamic Test Data', () => {

    it('should generate unique test data', () => {
      // Generate unique data using timestamp
      const timestamp = Date.now()
      const uniqueUser = `user_${timestamp}`
      const uniqueEmail = `test_${timestamp}@example.com`

      cy.log(`Generated username: ${uniqueUser}`)
      cy.log(`Generated email: ${uniqueEmail}`)

      // Use in registration or form tests
      cy.visit('/login')
      cy.get('#newUser').click()
      // Fill registration form with unique data
    })

    it('should use random data generators', () => {
      // Simple random string generator
      const randomString = (length) =>
        Math.random().toString(36).substring(2, 2 + length)

      // Random number in range
      const randomNumber = (min, max) =>
        Math.floor(Math.random() * (max - min + 1)) + min

      const testData = {
        firstName: `User_${randomString(5)}`,
        lastName: `Last_${randomString(5)}`,
        age: randomNumber(18, 65),
        phone: `555${randomNumber(1000000, 9999999)}`,
      }

      cy.log(`Generated: ${JSON.stringify(testData)}`)
    })
  })
})
