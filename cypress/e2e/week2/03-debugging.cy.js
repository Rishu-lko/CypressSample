// =============================================================
// WEEK 2 - Debugging Tests
// Learn to use .debug(), .pause(), and Chrome DevTools
// =============================================================

describe('Week 2: Debugging Techniques', () => {
  beforeEach(() => {
    cy.visit('/books')
  })

  // ===== SECTION 1: Using .pause() =====
  context('Using .pause()', () => {
    it('should pause execution for manual inspection', () => {
      cy.get('#searchBox').type('Git')

      // .pause() stops execution here
      // You can inspect the DOM, step through commands manually
      // Click "Resume" in the Test Runner to continue
      cy.pause()

      cy.get('#searchBox').should('have.value', 'Git')
    })
  })

  // ===== SECTION 2: Using .debug() =====
  context('Using .debug()', () => {
    it('should log subject to console for inspection', () => {
      // .debug() logs the current subject to the browser console
      // Open DevTools (F12) to see the output
      cy.get('#searchBox').debug()

      cy.get('.main-header').debug()
    })

    it('should use debug in a chain', () => {
      cy.get('#searchBox')
        .type('JavaScript')
        .debug() // Logs the input element with typed value
        .should('have.value', 'JavaScript')
    })
  })

  // ===== SECTION 3: Using cy.log() =====
  context('Using cy.log()', () => {
    it('should add messages to the Command Log', () => {
      cy.log('--- Starting search test ---')

      cy.get('#searchBox').type('Git')
      cy.log('Typed search term: Git')

      cy.get('.rt-tr-group').then(($rows) => {
        cy.log(`Found ${$rows.length} rows`)
      })

      cy.log('--- Test completed ---')
    })
  })

  // ===== SECTION 4: Using console.log with .then() =====
  context('Console Logging', () => {
    it('should use .then() to access element values', () => {
      cy.get('#searchBox').type('Git')

      cy.get('#searchBox').then(($input) => {
        // Access jQuery element properties
        const value = $input.val()
        console.log('Input value:', value)
        console.log('Input element:', $input[0])

        // You can set breakpoints in DevTools on this line
        debugger // Opens DevTools debugger if DevTools is open

        expect(value).to.equal('Git')
      })
    })

    it('should inspect multiple elements', () => {
      cy.get('.rt-tr-group').then(($rows) => {
        console.log('Number of rows:', $rows.length)
        console.log('First row HTML:', $rows.first().html())
      })
    })
  })

  // ===== SECTION 5: Time Travel Debugging =====
  context('Time Travel (Test Runner Feature)', () => {
    it('demonstrates command log time travel', () => {
      // TRAINER NOTE: Show this in the Test Runner UI
      // - Each command in the left panel is a "snapshot"
      // - Click on any command to see the DOM state at that point
      // - This is "time travel debugging"

      cy.get('#searchBox').type('Git')
      cy.get('#searchBox').clear()
      cy.get('#searchBox').type('JavaScript')
      cy.get('#searchBox').should('have.value', 'JavaScript')

      // In the Test Runner, click each step to see the DOM change
    })
  })

  // ===== SECTION 6: Handling Test Failures =====
  context('Understanding Error Messages', () => {
    it('demonstrates a timeout error (commented)', () => {
      // TRAINER NOTE: Uncomment to show a timeout error
      // cy.get('#nonExistent', { timeout: 3000 }).should('be.visible')
      // Error: Timed out retrying after 3000ms: Expected to find element
      cy.log('Uncomment the line above to see timeout error')
    })

    it('demonstrates an assertion error (commented)', () => {
      // TRAINER NOTE: Uncomment to show assertion failure
      // cy.get('.main-header').should('have.text', 'Wrong Text')
      // Error: expected '<div.main-header>' to have text 'Wrong Text', but the text was 'Book Store'
      cy.log('Uncomment the line above to see assertion error')
    })

    it('should take screenshots on failure automatically', () => {
      // Cypress automatically takes screenshots on test failure
      // Screenshots are saved in cypress/screenshots/
      // This is configured in cypress.config.js
      cy.log('Screenshots are automatic on failure!')
    })
  })
})
