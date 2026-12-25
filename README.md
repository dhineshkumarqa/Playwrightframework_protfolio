# Playwright Automation Framework

A UI and API test automation framework built using **Playwright and JavaScript** for the Rahul Shetty Academy e-commerce practice application.

The framework follows the Page Object Model (POM), uses reusable custom fixtures, supports data-driven testing, and integrates with **GitHub Actions and Azure Playwright Workspaces** for automated cloud execution.

## Features

- Page Object Model (POM) architecture
- Reusable custom fixtures for login, dashboard and cart operations
- Data-driven negative login tests
- API testing using Playwright APIRequest
- Environment-based configuration using dotenv
- Secure credential management using `.env` locally and GitHub Secrets in CI
- Cross-environment browser execution
- Azure Playwright Workspace integration for cloud browser execution
- GitHub Actions CI/CD pipeline
- Automatic test execution on push and pull request to `main`
- HTML reports with screenshots, videos and traces on failure
- GitHub Actions artifact upload for test reports

## Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Playwright | UI and API automation |
| Node.js | JavaScript runtime |
| POM | Framework design pattern |
| Custom Fixtures | Reusable test setup |
| dotenv | Environment configuration |
| GitHub Actions | CI/CD automation |
| Azure Playwright Workspaces | Cloud browser execution |
| Git | Version control |
| GitHub | Source code repository |

## Project Structure

```text
Playwright-Automation-Portfolio/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── Fixtures/
│   └── Custom fixture files
│
├── PageObject/
│   └── Page object classes
│
├── Testdata/
│   └── Test data files
│
├── tests/
│   └── UI and API test specifications
│
├── playwright.config.js
├── playwright.service.config.js
├── package.json
├── package-lock.json
├── .env.example
└── .gitignore
```

## Prerequisites

- Node.js
- npm
- Git
- GitHub account
- Azure account (for cloud execution)

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/dhineshkumarqa/Playwrightframework_protfolio.git

cd Playwrightframework_protfolio
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium
```

Create a `.env` file using `.env.example` and configure:

```env
BASE_URL=https://rahulshettyacademy.com
USER_EMAIL=your_email
USER_PASSWORD=your_password
```

Never commit your actual `.env` file or login credentials to GitHub.

## Running Tests Locally

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open the HTML report:

```bash
npx playwright show-report
```

## Azure Playwright Workspace Integration

The framework integrates with Azure Playwright Workspaces to execute browser automation tests using cloud-hosted browsers.

The Azure configuration uses:

- `@azure/playwright`
- `@azure/identity`
- `DefaultAzureCredential`
- Azure Playwright Workspace browser endpoint

Run tests using the Azure service configuration:

```bash
npx playwright test --config=playwright.service.config.js --workers=1
```

The `PLAYWRIGHT_SERVICE_URL` environment variable specifies the Azure Playwright Workspace browser endpoint.

## GitHub Actions CI/CD Integration

The framework uses GitHub Actions to automate Playwright test execution.

The workflow is configured to trigger automatically when:

- Code is pushed to the `main` branch.
- A pull request targets the `main` branch.

### Pipeline Execution Steps

1. Checkout repository.
2. Set up Node.js.
3. Install project dependencies.
4. Authenticate with Azure using Azure Login.
5. Execute Playwright tests using the Azure service configuration.
6. Upload the Playwright HTML report as a GitHub Actions artifact.

### GitHub Secrets and Variables

The following repository secrets are required:

| Name | Purpose |
|---|---|
| `BASE_URL` | Application URL |
| `USER_EMAIL` | Test login email |
| `USER_PASSWORD` | Test login password |
| `AZURE_CREDENTIALS` | Azure service principal credentials |
| `PLAYWRIGHT_SERVICE_URL` | Azure Playwright browser endpoint |

The Azure credentials and application login details are stored securely in GitHub and are not hardcoded in the workflow.

## Reporting

The framework generates Playwright HTML reports containing test execution results and failure diagnostics.

Reports are uploaded automatically to GitHub Actions as artifacts and retained for 30 days.

## Repository

GitHub: https://github.com/dhineshkumarqa/Playwrightframework_protfolio

## Author

Dhinesh Kumar

Playwright | JavaScript | UI Automation | API Testing | POM | CI/CD | Azure Playwright Workspaces