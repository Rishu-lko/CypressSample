// =============================================================
// WEEK 2 - MODULE: CORE TESTING
// Topic: Advanced Selectors, Assertions in Depth, Debugging
// Exercise: Automate product search and validation on an
//           e-commerce site (using DemoQA Book Store)
// =============================================================

describe('Week 2: Advanced Selectors', () => {
  beforeEach(() => {
    cy.visit('/books')
  })

  // ===== SECTION 1: CSS Selector Strategies =====
  context('CSS Selector Strategies', () => {
    it('Select by ID - most reliable', () => {
      // Best practice: Use data-testid or ID attributes
      cy.get('#searchBox').should('be.visible')
    })

    it('Select by Class name', () => {
      cy.get('.main-header').should('contain.text', 'Book Store')
    })

    it('Select by Attribute', () => {
      // Exact match
      cy.get('[placeholder="Type to search"]').should('exist')

      // Partial attribute match - starts with
      cy.get('[id^="search"]').should('exist')

      // Partial attribute match - ends with
      cy.get('[id$="Box"]').should('exist')

      // Partial attribute match - contains
      cy.get('[id*="earch"]').should('exist')
    })

    it('Select by combined selectors', () => {
      // Tag + class
      cy.get('input.form-control').should('exist')

      // Multiple classes
      cy.get('.text-right.fullButton').should('exist')
    })

    it('Select by hierarchy (parent > child)', () => {
      // Direct child
      cy.get('.books-wrapper > div').should('exist')

      // Descendant (any level deep)
      cy.get('.books-wrapper input').should('exist')
    })

    it('Select by pseudo-selectors', () => {
      // First child
      cy.get('.rt-tr-group:first-child').should('exist')

      // nth-child
      cy.get('.rt-tr-group:nth-child(2)').should('exist')

      // not selector
      cy.get('input:not([type="hidden"])').should('have.length.greaterThan', 0)
    })

    it('Select siblings and adjacent elements', () => {
      // Find element then navigate to sibling
      cy.get('.main-header')
        .parent()
        .find('input')
        .should('exist')
    })
  })

  // ===== SECTION 2: XPath Alternative Approaches =====
  context('XPath-like Selection Without Plugin', () => {
    it('Find by text content (replaces XPath contains())', () => {
      // Instead of: //span[contains(text(), "Git")]
      cy.contains('span', 'Git').should('exist')
    })

    it('Find parent from child (replaces XPath ancestor::)', () => {
      // Instead of: //span[text()="Git Pocket Guide"]/ancestor::div[@class="rt-tr"]
      cy.contains('Git Pocket Guide')
        .parents('.rt-tr')
        .should('exist')
    })

    it('Find next sibling (replaces XPath following-sibling::)', () => {
      cy.get('.rt-tr-group')
        .first()
        .next()
        .should('exist')
    })

    it('Filter elements (replaces XPath predicates)', () => {
      // Get all links and filter
      cy.get('a')
        .filter('[href*="git"]')
        .should('have.length.greaterThan', 0)
    })
  })

  // ===== SECTION 3: Using data-* Attributes (Best Practice) =====
  context('Best Practice: data-testid Selectors', () => {
    it('Demonstrates why data attributes are preferred', () => {
      // AVOID: Fragile selectors that break with UI changes
      // cy.get('.btn-primary.mt-2.mb-3')  // Changes if styling changes
      // cy.get('div > div > button:nth-child(2)')  // Changes if DOM restructures

      // PREFER: Semantic selectors
      // cy.get('[data-testid="login-button"]')
      // cy.get('[data-cy="submit-form"]')

      // When data-testid isn't available, use this priority:
      // 1. data-testid, data-cy, data-test
      // 2. ID
      // 3. Name attribute
      // 4. Placeholder text
      // 5. Label text (via cy.contains)
      // 6. CSS class (last resort)

      cy.get('#searchBox').should('exist') // ID - second best
    })
  })
})
