# Playwrightframework_protfolio

# Playwright Automation Framework

UI and API test automation for the Rahul Shetty Academy e-commerce practice site, using Playwright and JavaScript.

## Features
- Page Object Model
- Custom fixtures for login and page setup
- Data-driven negative login tests
- API login test
- Credentials kept in `.env`
- HTML report with screenshots, videos and traces on failure

## Project Structure
```
Fixtures/      custom fixtures
PageObject/    page classes
Testdata/      test data
tests/         test specs
```

## Setup
```bash
git clone https://github.com/dhineshkumarqa/Playwrightframework_protfolio.git
cd Playwrightframework_protfolio
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` and fill in:
```
BASE_URL=https://rahulshettyacademy.com
USER_EMAIL=your_email
USER_PASSWORD=your_password
```

## Run Tests
```bash
npm test
npm run test:headed
npm run test:ui
npx playwright show-report
```

## Coming Next
- Cart and checkout tests
- GitHub Actions pipeline