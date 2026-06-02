// ***********************************************************
// This file is processed and loaded automatically before test files.
// You can add global configuration and behavior that modifies Cypress here.
// ***********************************************************

// Import custom commands
import './commands'

// Hide fetch/XHR requests from the Cypress command log (reduces noise)
const app = window.top
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style')
  style.innerHTML = `.command-name-request, .command-name-xhr { display: none }`
  style.setAttribute('data-hide-command-log-request', '')
  app.document.head.appendChild(style)
}
