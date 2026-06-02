# Cypress Training Program - 6 Week Course

## 📋 Course Overview

A comprehensive 6-week Cypress automation testing training program with hands-on exercises, sample code, and progressive learning modules.

**Target Application:** [DemoQA](https://demoqa.com) - Free practice website for test automation

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Open Cypress Test Runner (interactive mode)
npm run cy:open

# 3. Run all tests (headless)
npm run cy:run

# 4. Run specific week's tests
npm run cy:run:week1
npm run cy:run:week2
npm run cy:run:week3
npm run cy:run:week4
npm run cy:run:week5
npm run cy:run:week6
```

---

## 📁 Project Structure

```
CypressSample/
├── cypress/
│   ├── e2e/
│   │   ├── week1/                    # Foundations
│   │   │   ├── 01-login-tests.cy.js      # Login test suite (exercise)
│   │   │   └── 02-basic-commands.cy.js   # Commands reference
│   │   ├── week2/                    # Core Testing
│   │   │   ├── 01-advanced-selectors.cy.js
│   │   │   ├── 02-assertions-in-depth.cy.js
│   │   │   ├── 03-debugging.cy.js
│   │   │   └── 04-exercise-book-search.cy.js
│   │   ├── week3/                    # Data & Fixtures
│   │   │   ├── 01-fixtures-and-data.cy.js
│   │   │   ├── 02-environment-config.cy.js
│   │   │   └── 03-exercise-checkout-flow.cy.js
│   │   ├── week4/                    # Advanced Topics
│   │   │   ├── 01-custom-commands.cy.js
│   │   │   ├── 02-network-intercept.cy.js
│   │   │   └── 03-exercise-commands-mocking.cy.js
│   │   ├── week5/                    # Quality & Best Practices
│   │   │   ├── 01-avoiding-flaky-tests.cy.js
│   │   │   ├── 02-test-isolation-structure.cy.js
│   │   │   ├── 03-code-maintainability.cy.js
│   │   │   └── 04-exercise-refactoring.cy.js
│   │   └── week6/                    # CI/CD & Team Project
│   │       ├── 01-ci-cd-tests.cy.js
│   │       └── 02-team-project.cy.js
│   ├── fixtures/                     # Test data files
│   │   ├── users.json
│   │   ├── books.json
│   │   ├── checkout.json
│   │   └── checkout-scenarios.json
│   └── support/
│       ├── commands.js               # Custom commands
│       └── e2e.js                    # Support file
├── .github/workflows/
│   └── cypress.yml                   # GitHub Actions CI
├── .gitlab-ci.yml                    # GitLab CI (alternative)
├── cypress.config.js                 # Cypress configuration
├── cypress.env.json                  # Environment variables (gitignored)
├── package.json                      # Dependencies & scripts
└── README.md                         # This file
```

---

## 📅 Weekly Curriculum

### Week 1: Foundations
| Topic | File | Key Concepts |
|-------|------|--------------|
| Login Test Suite | `week1/01-login-tests.cy.js` | `cy.visit`, `cy.get`, `cy.contains`, `.should()`, `expect()` |
| Basic Commands | `week1/02-basic-commands.cy.js` | Navigation, querying, actions, assertions |

**Exercise:** Build a login test suite with positive/negative cases

**Key Takeaways:**
- Cypress runs in the browser (same-origin)
- Commands are asynchronous but queued sequentially
- `.should()` automatically retries assertions

---

### Week 2: Core Testing
| Topic | File | Key Concepts |
|-------|------|--------------|
| Advanced Selectors | `week2/01-advanced-selectors.cy.js` | CSS selectors, hierarchy, pseudo-selectors |
| Assertions in Depth | `week2/02-assertions-in-depth.cy.js` | Visibility, text, value, state, chaining |
| Debugging | `week2/03-debugging.cy.js` | `.debug()`, `.pause()`, `cy.log()`, time travel |
| Exercise | `week2/04-exercise-book-search.cy.js` | Book Store automation |

**Exercise:** Automate product search and validation on Book Store

**Key Takeaways:**
- Prefer `data-testid` > `#id` > `[name]` > `.class` for selectors
- Use the Test Runner's time-travel for debugging
- Combine `.debug()` with Chrome DevTools

---

### Week 3: Data & Fixtures
| Topic | File | Key Concepts |
|-------|------|--------------|
| Fixtures & Data | `week3/01-fixtures-and-data.cy.js` | `cy.fixture()`, aliases, data-driven testing |
| Environment Config | `week3/02-environment-config.cy.js` | `Cypress.env()`, multi-environment setup |
| Exercise | `week3/03-exercise-checkout-flow.cy.js` | Checkout flow with multiple profiles |

**Exercise:** Automate checkout using fixture data and user profiles

**Key Takeaways:**
- Keep test data in fixtures, not hardcoded in tests
- Use `cypress.env.json` for secrets (gitignored)
- Data-driven tests use `forEach` over test data arrays

---

### Week 4: Advanced Topics
| Topic | File | Key Concepts |
|-------|------|--------------|
| Custom Commands | `week4/01-custom-commands.cy.js` | Parent/child commands, `Cypress.Commands.add` |
| Network Intercept | `week4/02-network-intercept.cy.js` | `cy.intercept()`, stubbing, mocking errors |
| Exercise | `week4/03-exercise-commands-mocking.cy.js` | Custom login + API mocking |

**Exercise:** Create reusable login command, stub APIs, mock payment failures

**Key Takeaways:**
- Custom commands reduce code duplication
- `cy.intercept()` can spy (observe) or stub (replace) network calls
- Mock errors to test edge cases without backend dependencies

---

### Week 5: Quality & Best Practices
| Topic | File | Key Concepts |
|-------|------|--------------|
| Avoiding Flaky Tests | `week5/01-avoiding-flaky-tests.cy.js` | Retry-ability, stable selectors, race conditions |
| Test Isolation | `week5/02-test-isolation-structure.cy.js` | Independence, AAA pattern, hooks |
| Code Maintainability | `week5/03-code-maintainability.cy.js` | Page Objects, App Actions, DRY |
| Exercise | `week5/04-exercise-refactoring.cy.js` | Before/After refactoring example |

**Exercise:** Refactor flaky tests (before/after comparison provided)

**Key Takeaways:**
- Never use `cy.wait(ms)` — wait for API calls or conditions
- Each test must be independent (can run in any order)
- Use Page Objects or App Actions for maintainability

---

### Week 6: CI/CD & Team Project
| Topic | File | Key Concepts |
|-------|------|--------------|
| CI-Ready Tests | `week6/01-ci-cd-tests.cy.js` | Headless execution, artifacts, tagging |
| Team Project | `week6/02-team-project.cy.js` | Full E2E: Register → Login → Browse → Checkout |
| GitHub Actions | `.github/workflows/cypress.yml` | CI pipeline configuration |
| GitLab CI | `.gitlab-ci.yml` | Alternative CI configuration |

**Exercise:** Configure CI, generate reports, peer review, team demo

**Key Takeaways:**
- Tests must be deterministic for CI
- Upload screenshots/videos as artifacts on failure
- Use parallel execution for speed

---

## 🛠 Useful Commands

```bash
# Run with specific browser
npm run cy:run:chrome

# Run with reporter
npm run cy:run:report

# Run headed (see the browser)
npm run cy:run:headed

# Run single spec file
npx cypress run --spec "cypress/e2e/week1/01-login-tests.cy.js"

# Override environment variables from CLI
npx cypress run --env apiUrl=https://staging.example.com,testUser=stageUser

# Run with different config file
npx cypress run --config-file cypress.staging.config.js
```

---

## 📊 Reporting

After running with the report script, find HTML reports in:
```
cypress/reports/
```

To generate a combined report:
```bash
npx mochawesome-merge "cypress/reports/*.json" > combined.json
npx marge combined.json --reportDir cypress/reports/final --inline
```

---

## 🎯 Training Tips for Trainers

1. **Start each week** with a live demo using `npm run cy:open`
2. **Show the Test Runner UI** — time travel, DOM snapshots, command log
3. **Let trainees modify code** — encourage experimentation
4. **Use `.pause()`** in early weeks for step-by-step execution
5. **Week 5 exercise** — show the "before" code first, ask trainees to find problems
6. **Week 6** — have teams fork the repo and set up their own CI pipeline

---

## 📚 Additional Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Cypress Real World App](https://github.com/cypress-io/cypress-realworld-app)
- [DemoQA Practice Site](https://demoqa.com)
- [Cypress Recipes](https://github.com/cypress-io/cypress-example-recipes)

---

## ✅ Prerequisites for Trainees

- Node.js 16+ installed
- VS Code (recommended) with Cypress extension
- Basic JavaScript knowledge
- Git basics (for Week 6)
- Chrome/Edge browser

---

## 📝 License

MIT - Free to use for training purposes.
