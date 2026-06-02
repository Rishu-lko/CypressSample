// =============================================================
// WEEK 2 - HANDS-ON EXERCISE
// Automate product search and validation on Book Store
// =============================================================

describe('Week 2 Exercise: Book Store Search & Validation', () => {
  beforeEach(() => {
    cy.visit('/books')
  })

  context('Search Functionality', () => {
    it('should search for a book by title', () => {
      cy.get('#searchBox').type('Git')

      // Verify search results contain the search term
      cy.get('.rt-tbody .rt-tr-group').each(($row) => {
        const rowText = $row.text()
        if (rowText.trim() !== '') {
          cy.wrap($row).should('contain.text', 'Git')
        }
      })
    })

    it('should show no results for invalid search', () => {
      cy.get('#searchBox').type('NonExistentBook12345')

      // Verify no results shown (all rows should be empty)
      cy.get('.rt-tbody .rt-tr-group')
        .first()
        .find('a')
        .should('not.exist')
    })

    it('should clear search and show all books', () => {
      // Search first
      cy.get('#searchBox').type('Git')
      cy.wait(500) // Wait for search to filter

      // Clear search
      cy.get('#searchBox').clear()

      // All books should be visible again
      cy.get('.rt-tbody .rt-tr-group')
        .find('a')
        .should('have.length.greaterThan', 1)
    })

    it('should search be case-insensitive', () => {
      cy.get('#searchBox').type('git')
      cy.get('.rt-tbody').should('contain.text', 'Git')
    })
  })

  context('Book Details Validation', () => {
    it('should navigate to book details page', () => {
      // Click on the first book link
      cy.get('.rt-tbody a').first().click()

      // Verify we're on the book details page
      cy.url().should('include', '/books?book=')

      // Verify book details are displayed
      cy.get('#ISBN-wrapper').should('be.visible')
      cy.get('#title-wrapper').should('be.visible')
      cy.get('#author-wrapper').should('be.visible')
      cy.get('#publisher-wrapper').should('be.visible')
    })

    it('should display correct book information', () => {
      // Click on a specific book
      cy.contains('a', 'Git Pocket Guide').click()

      // Verify book details
      cy.get('#title-wrapper .text-right').should('have.text', 'Git Pocket Guide')
      cy.get('#author-wrapper .text-right').should('not.be.empty')
      cy.get('#publisher-wrapper .text-right').should('not.be.empty')
      cy.get('#pages-wrapper .text-right').should('not.be.empty')
    })

    it('should navigate back to book list', () => {
      // Go to book details
      cy.get('.rt-tbody a').first().click()
      cy.url().should('include', '/books?book=')

      // Navigate back
      cy.get('#addNewRecordButton').contains('Back To Book Store').click()

      // Verify we're back on the list
      cy.url().should('include', '/books')
      cy.get('#searchBox').should('be.visible')
    })
  })

  context('Table Validation', () => {
    it('should verify table headers', () => {
      cy.get('.rt-thead .rt-th').should('have.length.greaterThan', 0)
      cy.get('.rt-thead').should('contain.text', 'Title')
      cy.get('.rt-thead').should('contain.text', 'Author')
      cy.get('.rt-thead').should('contain.text', 'Publisher')
    })

    it('should verify table has data rows', () => {
      cy.get('.rt-tbody .rt-tr-group')
        .should('have.length.greaterThan', 0)
    })

    it('should verify each book row has required information', () => {
      // Get only rows that have actual content
      cy.get('.rt-tbody .rt-tr-group a').each(($link) => {
        // Each book should have a non-empty title
        expect($link.text()).to.not.be.empty
      })
    })
  })
})
