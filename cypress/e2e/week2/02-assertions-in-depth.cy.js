// =============================================================
// WEEK 2 - Assertions in Depth
// Comprehensive guide to all assertion types in Cypress
// =============================================================

describe('Week 2: Assertions in Depth', () => {
  beforeEach(() => {
    cy.visit('/books')
  })

  // ===== SECTION 1: Visibility Assertions =====
  context('Visibility Assertions', () => {
    it('should verify element is visible', () => {
      cy.get('#searchBox').should('be.visible')
    })

    it('should verify element exists in DOM but may not be visible', () => {
      // 'exist' checks DOM presence (element might be hidden)
      cy.get('#searchBox').should('exist')
    })

    it('should verify element does NOT exist', () => {
      cy.get('#nonExistentElement').should('not.exist')
    })

    it('should verify element is hidden', () => {
      // Elements that are in DOM but not displayed
      // cy.get('.hidden-element').should('be.hidden')
      // cy.get('.hidden-element').should('not.be.visible')
      cy.get('#searchBox').should('not.be.hidden')
    })
  })

  // ===== SECTION 2: Text Assertions =====
  context('Text Assertions', () => {
    it('should check exact text', () => {
      cy.get('.main-header').should('have.text', 'Book Store')
    })

    it('should check text contains', () => {
      cy.get('.main-header').should('contain.text', 'Book')
    })

    it('should check text does not contain', () => {
      cy.get('.main-header').should('not.contain.text', 'Login')
    })

    it('should check text with regex', () => {
      cy.get('.main-header').invoke('text').should('match', /Book\s*Store/)
    })

    it('should check text case-insensitively', () => {
      cy.get('.main-header')
        .invoke('text')
        .then((text) => {
          expect(text.toLowerCase()).to.include('book store')
        })
    })
  })

  // ===== SECTION 3: Value Assertions =====
  context('Value Assertions', () => {
    it('should check input value', () => {
      cy.get('#searchBox').type('JavaScript')
      cy.get('#searchBox').should('have.value', 'JavaScript')
    })

    it('should check input is empty', () => {
      cy.get('#searchBox').should('have.value', '')
    })

    it('should check value contains text', () => {
      cy.get('#searchBox').type('Learn JS')
      cy.get('#searchBox').invoke('val').should('include', 'JS')
    })
  })

  // ===== SECTION 4: Attribute & Property Assertions =====
  context('Attribute & Property Assertions', () => {
    it('should check element has attribute', () => {
      cy.get('#searchBox').should('have.attr', 'placeholder')
    })

    it('should check attribute value', () => {
      cy.get('#searchBox').should('have.attr', 'placeholder', 'Type to search')
    })

    it('should check CSS property', () => {
      cy.get('.main-header').should('have.css', 'font-size')
    })

    it('should check specific CSS value', () => {
      cy.get('.main-header')
        .should('have.css', 'font-weight')
        .and('match', /700|bold/)
    })
  })

  // ===== SECTION 5: State Assertions =====
  context('State Assertions', () => {
    it('should check element is enabled/disabled', () => {
      cy.get('#searchBox').should('not.be.disabled')
      cy.get('#searchBox').should('be.enabled')
    })

    it('should check checkbox/radio state', () => {
      // Example for checkboxes (visit a page with checkboxes)
      cy.visit('/checkbox')
      cy.get('.rct-checkbox').first().click()
      // After interaction, verify state
    })

    it('should check element has class', () => {
      cy.get('#searchBox').should('have.class', 'form-control')
    })

    it('should check element does not have class', () => {
      cy.get('#searchBox').should('not.have.class', 'error')
    })
  })

  // ===== SECTION 6: Length & Count Assertions =====
  context('Length & Count Assertions', () => {
    it('should check number of elements', () => {
      cy.get('.rt-tr-group').should('have.length', 10)
    })

    it('should check elements count is greater than', () => {
      cy.get('.rt-tr-group').should('have.length.greaterThan', 0)
    })

    it('should check elements count is less than', () => {
      cy.get('.rt-tr-group').should('have.length.lessThan', 100)
    })

    it('should check at least N elements exist', () => {
      cy.get('.rt-tr-group').should('have.length.at.least', 1)
    })
  })

  // ===== SECTION 7: Chaining Multiple Assertions =====
  context('Chaining Assertions', () => {
    it('should chain multiple assertions with .and()', () => {
      cy.get('#searchBox')
        .should('be.visible')
        .and('be.enabled')
        .and('have.attr', 'placeholder', 'Type to search')
        .and('have.value', '')
    })

    it('should use callback for complex assertions', () => {
      cy.get('.main-header').should(($el) => {
        expect($el).to.have.length(1)
        expect($el.text()).to.equal('Book Store')
        expect($el).to.have.css('font-size')
      })
    })
  })
})
