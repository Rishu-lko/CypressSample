// ***********************************************
// Custom Commands - Week 4 Topic
// This file is where you define reusable commands
// that can be used across all your test files.
// ***********************************************

// ===== WEEK 4: Custom Login Command =====
// Reusable login command that can be called from any test
Cypress.Commands.add('login', (username, password) => {
  // Use environment variables as defaults if not provided
  const user = username || Cypress.env('testUser')
  const pass = password || Cypress.env('testPassword')

  cy.visit('/login')
  cy.get('#userName').type(user)
  cy.get('#password').type(pass)
  cy.get('#login').click()
})

// ===== WEEK 4: API Login Command (faster, bypasses UI) =====
Cypress.Commands.add('loginViaApi', (username, password) => {
  const user = username || Cypress.env('testUser')
  const pass = password || Cypress.env('testPassword')

  cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/Account/v1/Login`,
    body: {
      userName: user,
      password: pass,
    },
  }).then((response) => {
    // Store the token for subsequent requests
    window.localStorage.setItem('token', response.body.token)
    window.localStorage.setItem('userID', response.body.userId)
  })
})

// ===== WEEK 5: Custom assertion command =====
Cypress.Commands.add('shouldBeVisible', { prevSubject: true }, (subject) => {
  cy.wrap(subject).should('be.visible').and('not.be.disabled')
})

// ===== WEEK 5: Wait for page load =====
Cypress.Commands.add('waitForPageLoad', () => {
  cy.document().its('readyState').should('eq', 'complete')
})
