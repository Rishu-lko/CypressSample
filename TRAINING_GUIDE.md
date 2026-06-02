# Cypress Training Program - Trainer's Step-by-Step Guide

## How to Use This Guide
- Each week has **Trainer Steps**, **Demo Scripts**, and **Trainee Exercises**
- Estimated time per session: 2-3 hours
- Always start with a live demo, then let trainees practice
- Use DemoQA (https://demoqa.com) as the target application

---

# PRE-REQUISITES & PROJECT SETUP (Before Week 1)

## Software Requirements

Ensure every trainee has the following installed **before** the first session:

| Software | Minimum Version | Download Link | Verify Command |
|----------|----------------|---------------|----------------|
| Node.js | 16.x or higher | https://nodejs.org | `node --version` |
| npm | 8.x or higher | (comes with Node.js) | `npm --version` |
| VS Code | Latest | https://code.visualstudio.com | — |
| Git | 2.x or higher | https://git-scm.com | `git --version` |
| Chrome | Latest | https://google.com/chrome | — |

---

## Step-by-Step Project Setup from Scratch

### Option A: Clone the Ready-Made Training Project

```bash
# 1. Open terminal (PowerShell on Windows, Terminal on Mac/Linux)

# 2. Navigate to your workspace folder
cd C:\Users\YourName\Projects

# 3. Clone the training repository
git clone <repository-url> CypressSample

# 4. Navigate into the project
cd CypressSample

# 5. Install all dependencies
npm install

# 6. Verify Cypress is installed correctly
npx cypress verify

# 7. Open Cypress Test Runner
npm run cy:open
```

---

### Option B: Build the Project from Scratch (Recommended for Learning)

Use this approach if you want trainees to understand every piece of the setup.

#### Step 1: Create Project Folder & Initialize

```bash
# Create a new folder
mkdir CypressSample
cd CypressSample

# Initialize a Node.js project (creates package.json)
npm init -y
```

> **Explain:** "npm init -y creates a package.json file which tracks our project dependencies. The -y flag accepts all defaults."

#### Step 2: Install Cypress

```bash
# Install Cypress as a dev dependency
npm install cypress --save-dev
```

> **Explain:** "We use --save-dev because Cypress is a development/testing tool, not something that ships with production code. This takes a few minutes on first install as it downloads the Cypress binary."

**Expected output:**
```
added 1 package, and audited 2 packages in 45s
```

#### Step 3: Install Reporting Dependencies

```bash
# Install test reporter for HTML reports
npm install mochawesome mochawesome-merge mochawesome-report-generator --save-dev
```

#### Step 4: Open Cypress for First Time (Scaffolds Folders)

```bash
# This creates the cypress/ folder structure automatically
npx cypress open
```

> **Explain:** "The first time you open Cypress, it creates the default folder structure. You'll see a welcome screen — select 'E2E Testing', then choose a browser, and Cypress will scaffold the folders."

**What happens:**
1. Cypress opens a window
2. Select **"E2E Testing"**
3. Cypress shows the config files it will create → Click **"Continue"**
4. Select **Chrome** as the browser → Click **"Start E2E Testing in Chrome"**
5. You'll see a list of example specs → **Close Cypress for now**

**Folder structure created:**
```
CypressSample/
├── cypress/
│   ├── e2e/              ← Your test files go here
│   ├── fixtures/         ← Test data (JSON files)
│   │   └── example.json  ← Default example (delete later)
│   ├── support/
│   │   ├── commands.js   ← Custom commands
│   │   └── e2e.js        ← Global hooks/imports
│   ├── downloads/        ← Downloaded files during tests
├── cypress.config.js     ← Main configuration
├── node_modules/         ← Installed packages (don't edit)
├── package.json          ← Project metadata & scripts
└── package-lock.json     ← Exact dependency versions
```

#### Step 5: Configure cypress.config.js

Open `cypress.config.js` in VS Code and replace its contents:

```javascript
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // Base URL — all cy.visit() calls are relative to this
    baseUrl: 'https://demoqa.com',

    // Where to find test files
    specPattern: 'cypress/e2e/**/*.cy.js',

    // Support file (runs before each test file)
    supportFile: 'cypress/support/e2e.js',

    // Browser window size
    viewportWidth: 1280,
    viewportHeight: 720,

    // How long to wait for commands (milliseconds)
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,

    // Auto-retry failed tests (useful in CI)
    retries: {
      runMode: 2,    // Retries when running via CLI
      openMode: 0,   // No retries in Test Runner (interactive)
    },

    // Record video of test runs
    video: true,
    screenshotOnRunFailure: true,

    // Environment variables (accessible via Cypress.env('key'))
    env: {
      apiUrl: 'https://demoqa.com',
      loginUrl: '/login',
      testUser: 'testuser',
      testPassword: 'Test@1234',
    },
  },
})
```

> **Explain each setting:** "baseUrl means we write `cy.visit('/login')` instead of `cy.visit('https://demoqa.com/login')`. If the URL changes, we update ONE place."

#### Step 6: Setup Support Files

**Create `cypress/support/e2e.js`:**
```javascript
// This file runs before every single test file
// Import custom commands
import './commands'
```

**Create `cypress/support/commands.js`:**
```javascript
// Custom commands will be added here in Week 4
// For now, it's empty but ready
```

#### Step 7: Create Fixture Files

**Create `cypress/fixtures/users.json`:**
```json
{
  "validUser": {
    "username": "testuser",
    "password": "Test@1234"
  },
  "invalidUser": {
    "username": "invalidUser",
    "password": "Wrong@1234"
  }
}
```

#### Step 8: Add npm Scripts to package.json

Open `package.json` and add these scripts:

```json
{
  "scripts": {
    "cy:open": "cypress open",
    "cy:run": "cypress run",
    "cy:run:headed": "cypress run --headed",
    "cy:run:chrome": "cypress run --browser chrome",
    "cy:run:report": "cypress run --reporter mochawesome --reporter-options reportDir=cypress/reports,overwrite=false,html=true,json=true"
  }
}
```

> **Explain:** "npm scripts are shortcuts. Instead of typing `npx cypress open`, you type `npm run cy:open`. The team agrees on these command names."

#### Step 9: Create .gitignore

**Create `.gitignore` in project root:**
```
node_modules/
cypress/videos/
cypress/screenshots/
cypress/reports/
cypress.env.json
.DS_Store
*.log
```

> **Explain:** "We never commit node_modules (too large), test artifacts (generated fresh each run), or secrets (cypress.env.json)."

#### Step 10: Create Your First Test

**Create `cypress/e2e/my-first-test.cy.js`:**
```javascript
describe('My First Cypress Test', () => {
  it('should visit DemoQA and verify the page loads', () => {
    cy.visit('/')
    cy.title().should('not.be.empty')
    cy.contains('Elements').should('be.visible')
  })

  it('should navigate to the login page', () => {
    cy.visit('/login')
    cy.url().should('include', '/login')
    cy.get('#userName').should('be.visible')
    cy.get('#password').should('be.visible')
  })
})
```

#### Step 11: Run Your First Test

```bash
# Interactive mode (opens browser, shows steps)
npm run cy:open

# OR headless mode (CLI output only)
npm run cy:run -- --spec "cypress/e2e/my-first-test.cy.js"
```

---

## Verification Checklist (Give to Trainees)

Before Week 1 begins, every trainee should confirm:

- [ ] `node --version` shows v16+ 
- [ ] `npm --version` shows v8+
- [ ] `npx cypress verify` says "Cypress is verified"
- [ ] `npm run cy:open` launches the Test Runner
- [ ] Can run a test against https://demoqa.com successfully
- [ ] VS Code is installed with files visible

---

## Troubleshooting Common Setup Issues

| Problem | Solution |
|---------|----------|
| `npm install` fails with permission error | Run terminal as Administrator (Windows) or use `sudo` (Mac/Linux) |
| Cypress binary download fails | Set proxy: `npm config set proxy http://your-proxy:port` |
| "Cypress not found" after install | Run `npx cypress install` to re-download binary |
| Tests fail with "net::ERR_CONNECTION_REFUSED" | Check internet connection; DemoQA might be down temporarily |
| Corporate firewall blocks Cypress | Ask IT to whitelist `download.cypress.io` and `*.demoqa.com` |
| `npm run cy:open` opens but no specs shown | Verify `specPattern` in cypress.config.js matches your file paths |
| Node.js version too old | Download latest LTS from https://nodejs.org |

---

## VS Code Recommended Extensions

Tell trainees to install these extensions:

1. **ESLint** — JavaScript linting
2. **Cypress Snippets** — Auto-complete for cy commands
3. **Bracket Pair Colorization** — Built into VS Code (enable in settings)
4. **GitLens** — Enhanced Git integration (for Week 6)

To install from command line:
```bash
code --install-extension dbaeumer.vscode-eslint
code --install-extension andrew-codes.cypress-snippets
```

---
---

# WEEK 1: Foundations

## Session Objectives
By end of this session, trainees will:
- Understand what Cypress is and why it's used
- Install and run Cypress locally
- Write basic tests using core commands
- Create a login test suite

---

## Step 1: Introduction (15 min)

### What is Cypress?
Explain to trainees:

> "Cypress is a JavaScript-based end-to-end testing framework that runs directly in the browser. Unlike Selenium which operates outside the browser through WebDriver, Cypress executes inside the same run loop as your application."

**Key Differentiators (write on board):**
1. Runs in the browser (not WebDriver-based)
2. Automatic waiting (no explicit waits needed)
3. Time-travel debugging (snapshots at each step)
4. Real-time reloads on file save
5. Built-in stubbing and mocking

---

## Step 2: Installation & Setup (20 min)

> **Note:** If trainees completed the "Project Setup from Scratch" section above, they already have the project running. If using the cloned project, follow these steps:

### Live Demo - Follow these steps:

```bash
# 1. Verify Node.js is installed (must be 16+)
node --version

# 2. Navigate to the project folder
cd CypressSample

# 3. Install all dependencies (skip if already done in pre-setup)
npm install

# 4. Verify Cypress binary is ready
npx cypress verify

# 5. Open Cypress Test Runner
npm run cy:open
```

> **If any trainee has issues:** Refer them to the "Troubleshooting Common Setup Issues" table in the Pre-Requisites section above.

### Explain the project structure:
```
Point to each folder in VS Code and explain:

cypress/
├── e2e/          → "This is where test files live. Each .cy.js file is a test spec."
├── fixtures/     → "JSON files with test data. Keeps data separate from tests."
├── support/
│   ├── commands.js → "Reusable custom commands (we'll cover in Week 4)"
│   └── e2e.js     → "Runs before every test file. Global setup."
cypress.config.js  → "Main configuration: baseUrl, timeouts, viewport"
```

### Explain `cypress.config.js`:
```javascript
// Open cypress.config.js and point out:
baseUrl: 'https://demoqa.com'    // "All cy.visit() calls are relative to this"
defaultCommandTimeout: 10000      // "Cypress waits up to 10s for elements"
viewportWidth: 1280               // "Browser window size during tests"
```

---

## Step 3: Test Runner UI Tour (10 min)

### After `npm run cy:open`:
1. Show the **browser selector** (Chrome, Firefox, Electron)
2. Show the **spec file list** — click `week1/01-login-tests.cy.js`
3. In the runner, point out:
   - **Left panel** = Command Log (each step listed)
   - **Right panel** = Application under test (live browser)
   - **Time travel** = Click any command to see DOM at that moment
   - **URL bar** = Shows current page URL

> "Click on any step in the command log. Notice how the right side shows the DOM state at that exact moment. This is time-travel debugging — one of Cypress's most powerful features."

---

## Step 4: Basic Commands Demo (30 min)

### Open `cypress/e2e/week1/02-basic-commands.cy.js`

Walk through each section live:

### 4.1 Navigation Commands
```javascript
cy.visit('/login')     // "Navigates to baseUrl + '/login'"
cy.go('back')          // "Browser back button"
cy.reload()            // "Refresh the page"
```
> **Key point:** "cy.visit() uses the baseUrl from config. Never hardcode full URLs."

### 4.2 Querying Commands
```javascript
cy.get('#userName')                        // "Select by ID — most reliable"
cy.get('.header-wrapper')                  // "Select by CSS class"
cy.get('[placeholder="Type to search"]')   // "Select by attribute"
cy.contains('Login')                       // "Find element containing this text"
```
> **Key point:** "cy.get() returns a Cypress wrapper, not a DOM element. You can't store it in a variable and use it later like in Selenium."

### 4.3 Action Commands
```javascript
cy.get('#userName').type('hello')    // "Types text character by character"
cy.get('#userName').clear()          // "Clears the input field"
cy.get('#login').click()             // "Clicks the element"
```

### 4.4 Assertions
```javascript
// Implicit assertion (chained)
cy.get('#login').should('be.visible')

// Multiple assertions chained
cy.get('#login')
  .should('be.visible')
  .and('not.be.disabled')
  .and('contain.text', 'Login')

// Explicit assertion (BDD)
cy.get('#userName').then(($el) => {
  expect($el).to.have.attr('type', 'text')
})
```
> **Key point:** "`.should()` automatically retries until the assertion passes or timeout expires. This is why Cypress rarely needs explicit waits!"

---

## Step 5: Hands-On Exercise (45 min)

### Open `cypress/e2e/week1/01-login-tests.cy.js`

Tell trainees:
> "Run this file in the Test Runner. Watch each test execute. Then try adding your own test case."

**Trainee Tasks:**
1. ✅ Run the existing login tests — observe pass/fail
2. ✅ Add a new test: verify the "New User" button navigates to `/register`
3. ✅ Add a test: verify password field hides text (type="password")
4. ✅ Add a test: verify you can navigate from login to book store

**Solution hint for Task 2:**
```javascript
it('should navigate to registration page', () => {
  cy.get('#newUser').click()
  cy.url().should('include', '/register')
})
```

---

## Step 6: Wrap-up & Q&A (10 min)

**Key concepts to reinforce:**
- Cypress commands are **queued**, not immediately executed
- `.should()` **retries** — this prevents most flakiness
- Always use `baseUrl` — never hardcode URLs
- Test Runner = best debugging tool

---
---

# WEEK 2: Core Testing

## Session Objectives
By end of this session, trainees will:
- Use advanced CSS selectors confidently
- Apply all types of assertions
- Debug failing tests effectively
- Automate a search-and-validate workflow

---

## Step 1: Advanced Selectors (30 min)

### Open `cypress/e2e/week2/01-advanced-selectors.cy.js`

### 1.1 Selector Priority (draw on board):

```
MOST RELIABLE ──────────────────────── LEAST RELIABLE
[data-testid]  >  #id  >  [name]  >  .class  >  tag  >  DOM path
```

### 1.2 Live Demo — Open DevTools (F12) on demoqa.com:

> "Right-click any element → Inspect. Look at the HTML. Identify the best selector."

**Practice exercise:** Ask trainees to find selectors for:
- The search box on /books → `#searchBox`
- The page header → `.main-header`
- The login button → `#login`

### 1.3 Attribute Selectors:
```javascript
// Exact match
cy.get('[placeholder="Type to search"]')

// Starts with (^=)
cy.get('[id^="search"]')      // id starts with "search"

// Ends with ($=)
cy.get('[id$="Box"]')         // id ends with "Box"

// Contains (*=)
cy.get('[id*="earch"]')       // id contains "earch"
```

### 1.4 XPath Alternatives:
> "Cypress doesn't support XPath natively, but you don't need it."

| XPath | Cypress Equivalent |
|-------|-------------------|
| `//span[contains(text(),'Git')]` | `cy.contains('span', 'Git')` |
| `//ancestor::div[@class="row"]` | `cy.contains('Git').parents('.row')` |
| `//following-sibling::div` | `cy.get('.item').next()` |

---

## Step 2: Assertions Deep Dive (25 min)

### Open `cypress/e2e/week2/02-assertions-in-depth.cy.js`

### Walk through assertion categories:

| Category | Example | Use When |
|----------|---------|----------|
| Visibility | `.should('be.visible')` | Verify user can see element |
| Existence | `.should('exist')` | Element in DOM (maybe hidden) |
| Text | `.should('have.text', 'Login')` | Exact text match |
| Text | `.should('contain.text', 'Log')` | Partial text match |
| Value | `.should('have.value', 'hello')` | Input field value |
| Attribute | `.should('have.attr', 'type', 'password')` | HTML attributes |
| CSS | `.should('have.css', 'color', 'rgb(255,0,0)')` | Styling |
| State | `.should('be.disabled')` | Form controls |
| Length | `.should('have.length', 5)` | Multiple elements |

### Key distinction:
```javascript
// have.text = EXACT match (including whitespace)
cy.get('.header').should('have.text', 'Book Store')

// contain.text = PARTIAL match (more forgiving)
cy.get('.header').should('contain.text', 'Book')

// include.text = same as contain.text
cy.get('.header').should('include.text', 'Book')
```

---

## Step 3: Debugging (20 min)

### Open `cypress/e2e/week2/03-debugging.cy.js`

### 3.1 Demo `.pause()`:
```javascript
cy.get('#searchBox').type('Git')
cy.pause()  // ← Test stops here. Click "Resume" in runner.
cy.get('.rt-tbody').should('contain.text', 'Git')
```
> "Use `.pause()` when you want to stop and inspect the page manually."

### 3.2 Demo `.debug()`:
```javascript
cy.get('#searchBox').debug()
// Open Chrome DevTools Console (F12) to see the element logged
```
> "Use `.debug()` when you want to inspect the element in the console."

### 3.3 Demo `cy.log()`:
```javascript
cy.log('About to search for Git')
cy.get('#searchBox').type('Git')
cy.log('Search complete')
```
> "Messages appear in the Command Log panel. Great for marking test phases."

### 3.4 Time-Travel Debugging (live demo):
1. Run a test in the Test Runner
2. Click on different commands in the left panel
3. Show how the right panel "travels back in time"
4. Point out the before/after state toggle (pin icon)

---

## Step 4: Hands-On Exercise (40 min)

### Open `cypress/e2e/week2/04-exercise-book-search.cy.js`

**Trainee Tasks:**
1. ✅ Run the existing book search tests
2. ✅ Add a test that searches by author name
3. ✅ Add a test that verifies the book count in the table
4. ✅ Add a test that clicks a book and verifies the ISBN is displayed
5. ✅ Use `.pause()` inside a test to inspect the DOM mid-execution

---
---

# WEEK 3: Data & Fixtures

## Session Objectives
By end of this session, trainees will:
- Load and use fixture files for test data
- Implement data-driven testing patterns
- Configure environment variables
- Manage multiple test environments

---

## Step 1: Why Fixtures? (10 min)

### Explain the problem:
```javascript
// ❌ BAD: Hardcoded test data in test file
it('should login', () => {
  cy.get('#userName').type('testuser')      // What if username changes?
  cy.get('#password').type('Test@1234')     // Passwords in code = security risk
})

// ✅ GOOD: Data from fixture file
it('should login', () => {
  cy.fixture('users.json').then((users) => {
    cy.get('#userName').type(users.validUser.username)
    cy.get('#password').type(users.validUser.password)
  })
})
```

**Benefits:**
- Single source of truth for test data
- Easy to update without changing tests
- Can have different data per environment
- Secrets stay in gitignored files

---

## Step 2: Loading Fixtures (25 min)

### Open `cypress/e2e/week3/01-fixtures-and-data.cy.js`

### Show the fixture files first:
Open `cypress/fixtures/users.json`:
```json
{
  "validUser": { "username": "testuser", "password": "Test@1234" },
  "invalidUser": { "username": "invalidUser", "password": "Wrong@1234" }
}
```

### Three ways to load fixtures:

**Method 1: cy.fixture() + .then()**
```javascript
cy.fixture('users.json').then((users) => {
  // users = the parsed JSON object
  cy.get('#userName').type(users.validUser.username)
})
```

**Method 2: Alias with @**
```javascript
cy.fixture('users.json').as('userData')
cy.get('@userData').then((users) => {
  // Same data, accessed via alias
})
```

**Method 3: this context (requires function() not =>)**
```javascript
beforeEach(function() {
  cy.fixture('users.json').then((data) => {
    this.users = data
  })
})

it('test', function() {
  cy.get('#userName').type(this.users.validUser.username)
})
```

> **Caution:** "Method 3 requires `function()` keyword — arrow functions don't have `this` binding."

---

## Step 3: Data-Driven Testing (25 min)

### Explain the pattern:
> "Instead of writing 4 separate tests for 4 users, write ONE test template and loop over data."

```javascript
const testCases = [
  { desc: 'valid user', user: 'testuser', pass: 'Test@1234', success: true },
  { desc: 'invalid pass', user: 'testuser', pass: 'wrong', success: false },
  { desc: 'invalid user', user: 'nouser', pass: 'Test@1234', success: false },
]

testCases.forEach((tc) => {
  it(`Login: ${tc.desc}`, () => {
    cy.visit('/login')
    cy.get('#userName').type(tc.user)
    cy.get('#password').type(tc.pass)
    cy.get('#login').click()

    if (tc.success) {
      cy.url().should('include', '/profile')
    } else {
      cy.url().should('include', '/login')
    }
  })
})
```

> "This generates 3 separate tests in the runner — each with a clear name. If one fails, others still run."

---

## Step 4: Environment Variables (20 min)

### Open `cypress/e2e/week3/02-environment-config.cy.js`

### Where env vars come from (priority order):
```
1. CLI flags:         npx cypress run --env apiUrl=https://staging.com
2. cypress.env.json:  { "apiUrl": "https://staging.com" }
3. System env vars:   CYPRESS_apiUrl=https://staging.com
4. cypress.config.js: env: { apiUrl: "https://demoqa.com" }
```

### Using in tests:
```javascript
const apiUrl = Cypress.env('apiUrl')      // Read env var
const baseUrl = Cypress.config('baseUrl') // Read config value
```

### Multiple environments:
```bash
# Development (default)
npm run cy:run

# Staging
npx cypress run --env apiUrl=https://staging-api.example.com

# Production (read-only tests!)
npx cypress run --config-file cypress.production.config.js
```

---

## Step 5: Hands-On Exercise (30 min)

### Open `cypress/e2e/week3/03-exercise-checkout-flow.cy.js`

**Trainee Tasks:**
1. ✅ Run the existing fixture-based tests
2. ✅ Add a new user to `fixtures/users.json` and write a test using it
3. ✅ Create a data-driven test that searches for each book in `fixtures/books.json`
4. ✅ Override an env var from CLI and verify it in a test

---
---

# WEEK 4: Advanced Topics

## Session Objectives
By end of this session, trainees will:
- Create custom commands for repeated actions
- Intercept and observe network requests
- Mock/stub API responses
- Test error scenarios without backend changes

---

## Step 1: Custom Commands (30 min)

### Open `cypress/support/commands.js`

### Explain the motivation:
```javascript
// Without custom command — repeated in EVERY test file:
cy.visit('/login')
cy.get('#userName').type('testuser')
cy.get('#password').type('Test@1234')
cy.get('#login').click()

// With custom command — ONE line:
cy.login('testuser', 'Test@1234')
```

### How to create:
```javascript
// In cypress/support/commands.js:
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login')
  cy.get('#userName').type(username)
  cy.get('#password').type(password)
  cy.get('#login').click()
})
```

### Types of commands:

| Type | Example | Usage |
|------|---------|-------|
| Parent | `cy.login()` | Starts a new command chain |
| Child | `cy.get('btn').shouldBeVisible()` | Operates on previous subject |
| Dual | `cy.maybeWrap(subject)` | Works both ways |

### Live Demo:
1. Show `commands.js` — point out `cy.login` and `cy.loginViaApi`
2. Open `week4/01-custom-commands.cy.js`
3. Run in Test Runner — show `cy.login()` expanding in command log

---

## Step 2: Network Interception (45 min) ⭐ Most Important Week 4 Topic

### Open `cypress/e2e/week4/02-network-intercept.cy.js`

### 2.1 Why intercept?
> "In real projects, your app talks to APIs. You need to:
> 1. **Wait** for APIs to finish before asserting (avoid flakiness)
> 2. **Verify** the correct API calls are made
> 3. **Mock** responses to test edge cases (errors, empty states)
> 4. **Speed up** tests by not hitting real servers"

### 2.2 SPY pattern (observe, don't modify):
```javascript
// Setup the intercept BEFORE the action
cy.intercept('GET', '**/BookStore/v1/Books').as('getBooks')

// Trigger the action (visit loads books)
cy.visit('/books')

// Wait for the API call
cy.wait('@getBooks').then((interception) => {
  // Inspect what happened
  console.log(interception.response.statusCode)  // 200
  console.log(interception.response.body.books)  // [...]
})
```

> **Critical rule:** "ALWAYS set up `cy.intercept()` BEFORE the action that triggers the request!"

### 2.3 STUB pattern (replace with fake data):
```javascript
cy.intercept('GET', '**/BookStore/v1/Books', {
  statusCode: 200,
  body: {
    books: [
      { title: 'Fake Book', author: 'Fake Author' }
    ]
  }
}).as('stubbedBooks')

cy.visit('/books')
cy.wait('@stubbedBooks')

// UI shows our fake data!
cy.contains('Fake Book').should('be.visible')
```

### 2.4 MOCK ERRORS:
```javascript
// 500 Server Error
cy.intercept('GET', '**/BookStore/v1/Books', {
  statusCode: 500,
  body: { message: 'Internal Server Error' }
}).as('serverError')

// Network failure (server completely unreachable)
cy.intercept('GET', '**/BookStore/v1/Books', {
  forceNetworkError: true
}).as('networkDown')

// Slow response (test loading states)
cy.intercept('GET', '**/BookStore/v1/Books', {
  statusCode: 200,
  body: { books: [] },
  delay: 5000  // 5 second delay
}).as('slowResponse')
```

### 2.5 Live Demo Flow:
1. Open Network tab in DevTools (F12 → Network)
2. Visit /books — show the actual API call
3. Now run the stub test — show that NO real API call is made
4. Modify the stub data — show UI reflects the change

---

## Step 3: Hands-On Exercise (35 min)

### Open `cypress/e2e/week4/03-exercise-commands-mocking.cy.js`

**Trainee Tasks:**
1. ✅ Create a custom command `cy.searchBook(term)` in `commands.js`
2. ✅ Write a test that intercepts the books API and verifies response has 8+ books
3. ✅ Stub the books API to return only 1 book — verify UI shows just that book
4. ✅ Mock a 503 error and verify the app doesn't crash
5. ✅ Mock a delayed response (3s) and observe behavior

---
---

# WEEK 5: Quality & Best Practices

## Session Objectives
By end of this session, trainees will:
- Identify and fix common causes of flaky tests
- Write truly isolated tests
- Structure tests for maintainability
- Refactor poor test code into production-quality code

---

## Step 1: Flaky Tests (30 min)

### Open `cypress/e2e/week5/01-avoiding-flaky-tests.cy.js`

### What makes a test flaky?
> "A flaky test is one that sometimes passes and sometimes fails without code changes. It destroys trust in your test suite."

### The 5 Most Common Causes:

**Cause 1: Hardcoded waits**
```javascript
// ❌ FLAKY: What if the API takes 4 seconds today?
cy.wait(3000)
cy.get('.results').should('exist')

// ✅ STABLE: Wait for the actual event
cy.intercept('GET', '**/api/data').as('dataLoaded')
cy.wait('@dataLoaded')
cy.get('.results').should('exist')
```

**Cause 2: Fragile selectors**
```javascript
// ❌ FLAKY: Changes if anyone modifies the HTML structure
cy.get('div > div > div:nth-child(3) > button.btn-primary')

// ✅ STABLE: Dedicated test attribute or ID
cy.get('[data-testid="submit-button"]')
cy.get('#submitBtn')
```

**Cause 3: Race conditions**
```javascript
// ❌ FLAKY: Element might not be interactive yet
cy.get('#searchBox').type('Git')

// ✅ STABLE: Verify element is ready first
cy.get('#searchBox').should('be.visible').and('be.enabled').type('Git')
```

**Cause 4: Shared state between tests**
```javascript
// ❌ FLAKY: Test 2 depends on Test 1 running first
it('Test 1: creates user', () => { /* ... */ })
it('Test 2: logs in as that user', () => { /* breaks if Test 1 skipped */ })

// ✅ STABLE: Each test sets up its own state
beforeEach(() => {
  cy.clearCookies()
  cy.clearLocalStorage()
})
```

**Cause 5: Animations/transitions**
```javascript
// ❌ FLAKY: Modal still animating open
cy.get('.modal-button').click()
cy.get('.modal-input').type('text')  // Might fail during animation

// ✅ STABLE: Wait for animation to complete
cy.get('.modal-button').click()
cy.get('.modal-input').should('be.visible').type('text')
```

---

## Step 2: Test Isolation (20 min)

### Open `cypress/e2e/week5/02-test-isolation-structure.cy.js`

### The Golden Rule:
> "Every test should be able to run **alone**, in **any order**, and produce the **same result**."

### AAA Pattern:
```javascript
it('should search for a book', () => {
  // ARRANGE - Setup
  cy.intercept('GET', '**/Books').as('api')
  cy.visit('/books')
  cy.wait('@api')

  // ACT - Perform the action
  cy.get('#searchBox').type('Git')

  // ASSERT - Verify the result
  cy.get('.rt-tbody').should('contain.text', 'Git')
})
```

### Hooks usage:
```
before()     → Runs ONCE before all tests (DB seeding, one-time setup)
beforeEach() → Runs before EACH test (navigation, cleanup) ← USE THIS MOST
afterEach()  → Runs after EACH test (cleanup if needed)
after()      → Runs ONCE after all tests (rarely needed)
```

---

## Step 3: Code Maintainability (25 min)

### Open `cypress/e2e/week5/03-code-maintainability.cy.js`

### Page Object Pattern:
```javascript
// Define once:
const LoginPage = {
  usernameInput: '#userName',
  passwordInput: '#password',
  loginButton: '#login',

  visit() { cy.visit('/login') },
  login(user, pass) {
    this.visit()
    cy.get(this.usernameInput).type(user)
    cy.get(this.passwordInput).type(pass)
    cy.get(this.loginButton).click()
  }
}

// Use in tests:
it('should login', () => {
  LoginPage.login('user', 'pass')
  cy.url().should('include', '/profile')
})
```

**When to use Page Objects:**
- Same page tested in many spec files
- Complex pages with many elements
- Team with multiple test authors

**When custom commands are better:**
- Cross-page actions (login used everywhere)
- API shortcuts (loginViaApi)

---

## Step 4: Refactoring Exercise (35 min) ⭐ Key Exercise

### Open `cypress/e2e/week5/04-exercise-refactoring.cy.js`

### Teaching approach:
1. Show the "BEFORE" code (commented section) on screen
2. Ask: "What problems can you identify?" (5 min discussion)
3. Go through each problem one by one
4. Show the "AFTER" code as the solution
5. Have trainees refactor their own Week 1/2 tests

**Refactoring Checklist (give to trainees):**
- [ ] No `cy.wait(milliseconds)` — use intercepts
- [ ] No hardcoded URLs — use `baseUrl`
- [ ] Stable selectors only (#id, [data-testid])
- [ ] Each test is independent
- [ ] `beforeEach` for shared setup
- [ ] Custom commands for repeated actions
- [ ] Meaningful assertion messages
- [ ] Proper describe/context/it nesting

---
---

# WEEK 6: CI/CD & Team Project

## Session Objectives
By end of this session, trainees will:
- Configure Cypress in a CI/CD pipeline
- Generate and interpret test reports
- Work as a team on a shared test project
- Present their group project

---

## Step 1: CI/CD Concepts (20 min)

### Explain the CI/CD flow (draw on board):

```
Developer pushes code
        ↓
CI Pipeline triggers automatically
        ↓
┌─────────────────────────────┐
│  1. Install dependencies    │
│  2. Run Cypress tests       │  ← Headless (no visible browser)
│  3. Generate report         │
│  4. Upload artifacts        │
│  5. Pass/Fail notification  │
└─────────────────────────────┘
        ↓
Results visible in PR/MR
```

### Key differences: Local vs CI
| Aspect | Local | CI |
|--------|-------|-----|
| Mode | Headed (visible browser) | Headless (no display) |
| Speed | Your machine | Cloud machine (may be slower) |
| Feedback | Immediate (Test Runner) | After pipeline completes |
| Debugging | Time-travel, pause | Screenshots + videos |
| Environment | Your settings | Pipeline env vars |

---

## Step 2: GitHub Actions Walkthrough (25 min)

### Open `.github/workflows/cypress.yml`

Walk through each section:

```yaml
# TRIGGER: When does this run?
on:
  push:
    branches: [main, develop]    # On push to these branches
  pull_request:
    branches: [main]             # On PR targeting main
```

```yaml
# STEPS: What happens?
steps:
  - uses: actions/checkout@v4          # 1. Get the code
  - uses: actions/setup-node@v4        # 2. Install Node.js
  - run: npm ci                        # 3. Install dependencies
  - uses: cypress-io/github-action@v6  # 4. Run Cypress (official action)
  - uses: actions/upload-artifact@v4   # 5. Save screenshots/videos
```

```yaml
# ENVIRONMENT: How to pass secrets?
env:
  CYPRESS_testUser: ${{ secrets.TEST_USER }}         # From repo secrets
  CYPRESS_testPassword: ${{ secrets.TEST_PASSWORD }} # Never hardcode!
```

> "Secrets are configured in GitHub repo → Settings → Secrets → Actions"

---

## Step 3: Reporting Demo (15 min)

### Run tests with reporter:
```bash
npm run cy:run:report
```

### Show the output:
```
cypress/reports/
├── mochawesome.json       ← Machine-readable
└── mochawesome.html       ← Human-readable (open in browser)
```

### Open the HTML report — point out:
- Pass/fail summary
- Test duration
- Error messages with screenshots
- Embedded videos of failed tests

### Merging reports (for parallel runs):
```bash
npx mochawesome-merge "cypress/reports/*.json" > merged.json
npx marge merged.json --reportDir final-report --inline
```

---

## Step 4: Team Project Setup (30 min)

### Divide trainees into teams of 2-3

### Project Requirements:
> "Each team will automate a complete user journey on DemoQA."

**Minimum deliverables:**
1. Registration page tests (form validation)
2. Login tests (positive + negative)
3. Book Store search and browse tests
4. At least one test using API mocking
5. Custom command for login
6. Fixture file for test data
7. CI configuration (GitHub Actions or GitLab CI)
8. README explaining how to run

### Reference: `cypress/e2e/week6/02-team-project.cy.js`

### Branching strategy:
```bash
# Each team creates their branch
git checkout -b team-1/user-journey

# Work on their tests
# Create a Pull Request when done
# Other team reviews the PR (peer review!)
```

---

## Step 5: Peer Review Guidelines (10 min)

### Give trainees this checklist for reviewing each other's PRs:

**Code Review Checklist:**
- [ ] Tests follow AAA pattern (Arrange, Act, Assert)
- [ ] No hardcoded waits (`cy.wait(ms)`)
- [ ] Selectors are stable (#id or data-testid)
- [ ] Each test is independent
- [ ] Custom commands used for repeated actions
- [ ] Test data in fixtures (not hardcoded)
- [ ] Meaningful test names (describe what they verify)
- [ ] No commented-out code
- [ ] CI pipeline passes

---

## Step 6: Team Presentations (30 min)

### Each team presents:
1. **What they automated** (3 min demo)
2. **What challenges they faced** (2 min)
3. **What they learned** (1 min)

### Evaluation criteria:
| Criteria | Points |
|----------|--------|
| Tests run successfully in CI | 20 |
| Code follows best practices | 20 |
| Custom commands used effectively | 15 |
| API mocking demonstrates understanding | 15 |
| Test coverage (variety of scenarios) | 15 |
| Clean code & proper structure | 10 |
| Documentation (README) | 5 |

---
---

# Appendix A: Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| "Timed out retrying after 4000ms" | Element not found | Check selector, increase timeout, or wait for API |
| "cy.type() requires element" | Previous cy.get() failed | Ensure element exists and is visible first |
| Tests pass locally, fail in CI | Timing differences | Use cy.intercept() + cy.wait('@alias') |
| "Cross-origin error" | Navigating to different domain | Set `chromeWebSecurity: false` in config |
| Elements detach from DOM | Page re-renders during test | Re-query element after navigation/render |
| Tests affect each other | Shared state | Use beforeEach to reset, clear cookies/storage |

---

# Appendix B: Cypress Cheat Sheet

```javascript
// NAVIGATION
cy.visit('/path')              // Go to page
cy.go('back')                  // Browser back
cy.reload()                    // Refresh

// QUERYING
cy.get('#id')                  // By ID
cy.get('.class')               // By class
cy.get('[attr="val"]')         // By attribute
cy.contains('text')            // By text content
cy.get('parent').find('child') // Find within

// ACTIONS
.type('text')                  // Type text
.clear()                       // Clear input
.click()                       // Click
.dblclick()                    // Double click
.check()                       // Check checkbox
.uncheck()                     // Uncheck
.select('value')               // Select dropdown
.scrollIntoView()              // Scroll to element

// ASSERTIONS
.should('be.visible')          // Is visible
.should('exist')               // Is in DOM
.should('have.text', 'x')     // Exact text
.should('contain.text', 'x')  // Contains text
.should('have.value', 'x')    // Input value
.should('have.length', 3)     // Element count
.should('have.attr', 'k','v') // Attribute
.should('have.class', 'cls')  // Has CSS class
.should('be.disabled')         // Is disabled
.should('be.checked')          // Is checked
.and('not.be.empty')           // Chain assertions

// NETWORK
cy.intercept('GET', '/api/*').as('req')
cy.wait('@req')
cy.intercept('GET', '/api', { body: {} })  // Stub
cy.intercept('GET', '/api', { statusCode: 500 })  // Error

// UTILITIES
cy.fixture('file.json')        // Load test data
cy.log('message')              // Log to runner
cy.screenshot('name')          // Take screenshot
Cypress.env('key')             // Read env var
Cypress.config('baseUrl')      // Read config
```

---

# Appendix C: Recommended Practice Schedule

| Day | Activity | Duration |
|-----|----------|----------|
| Mon | Trainer-led session (theory + demo) | 2 hours |
| Tue | Self-paced practice (exercises) | 1-2 hours |
| Wed | Pair programming / team work | 1 hour |
| Thu | Code review / Q&A session | 1 hour |
| Fri | Mini quiz + preview of next week | 30 min |

---

*End of Training Guide*
