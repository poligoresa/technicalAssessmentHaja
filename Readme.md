# Interest Calculator Automation - Project README

## Project Overview

This project contains automated end-to-end tests for an Interest Calculator web application using Playwright and TypeScript. The tests verify the calculation of interest amounts across different durations (Daily, Monthly, Yearly) and handle various edge cases.

## Project Structure

```
interest-calculator-automation/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI/CD configuration for GitHub Actions
├── pages/
│   ├── InteresetCalculatorPage.ts  # Page Object Model for calculator
│   └── LoginPage.ts                # Page Object Model for login
├── tests/
│   └── interest-calculator.spec.ts # Test specifications
├── utils/
│   ├── interest.ts                 # Interest calculation utility
│   └── testData.ts                 # Test data scenarios
├── test-results/                   # Test execution results (gitignored)
├── playwright-report/              # HTML test reports (gitignored)
├── .gitignore
├── package.json
├── playwright.config.ts            # Playwright configuration
└── README.md
```

## Key Components

### 1. Page Objects

#### LoginPage (pages/LoginPage.ts)
Handles user authentication with Auth0:
- Email and password input
- Login button interaction
- Post-login verification

#### InterestCalculatorPage (pages/InteresetCalculatorPage.ts)
Manages calculator interactions:
- Principal amount input
- Interest rate selection
- Duration selection (Daily, Monthly, Yearly)
- Consent checkbox
- Calculate button
- Result verification

### 2. Test Specifications

#### Interest Calculator Tests (tests/interest-calculator.spec.ts)
Includes tests for:
- Interest calculations across multiple scenarios
- Zero principal and rate handling
- Negative principal amounts
- Large principal amounts
- All duration types (Daily, Monthly, Yearly)

### 3. Utilities

#### Interest Calculation (utils/interest.ts)
The `computeInterest` function calculates expected interest:
- **Daily**: `principal × (rate/100) × (1/365)`
- **Monthly**: `principal × (rate/100) × (1/12)`
- **Yearly**: `principal × (rate/100)`

#### Test Data (utils/testData.ts)
Defines test scenarios with:
- Principal amounts
- Interest rates
- Duration types
- Expected results

## Setup Instructions

### Prerequisites
- Node.js (LTS version recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/poligoresa/technicalAssessmentHaja.git
cd interest-calculator-automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install --with-deps
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode:
```bash
npm run test:headed
```

### View test report:
```bash
npm run test:report
```

## Configuration

### Playwright Configuration (playwright.config.ts)
- **Base URL**: `http://3.8.242.61/`
- **Browser**: Chromium (Desktop Chrome)
- **Test Directory**: `./tests`
- **Retries**: 2 on CI, 0 locally
- **Workers**: 1 on CI, undefined locally
- **Reporters**: HTML and list

## CI/CD

The project uses GitHub Actions for continuous integration (.github/workflows/playwright.yml):
- Triggers on push/PR to main/master branches
- Runs on Ubuntu latest
- Installs dependencies and Playwright browsers
- Executes all tests
- Uploads test reports as artifacts (30-day retention)

## Known Issues

### 1. Incorrect Monthly Interest Calculation
The application calculates incorrect interest for monthly duration periods.

**Test Case**: Principal: 2500, Rate: 10%, Duration: Monthly
- **Expected Interest**: 20.83 (calculated as: 2500 × 0.10 × (1/12) = 20.83)
- **Actual Interest**: 25.00
- **Error**: The application appears to not be dividing by 12 for monthly calculations

**Status**: Application Bug - Requires fix in the Interest Calculator backend/frontend logic
**Test Status**: Failing as expected - test correctly identifies the calculation error

### 2. Generic Error Message for Empty/Invalid Fields
The application displays a generic error message "Please fill in all fields" without providing specific guidance on which field(s) are missing or invalid.

**Issues Identified**:
- No visual indication (red border, asterisk, etc.) showing which fields are mandatory
- Error message doesn't specify which field needs attention (e.g., "Principal amount is required" or "Please enter interest rate")
- Users with empty or zero values in Principal or Rate fields receive the same generic message
- Poor user experience as users must manually check each field to identify the issue

**Expected Behaviour**: 
- Each mandatory field should be clearly marked with an asterisk (*) or "Required" label
- Error messages should be field-specific: "Principal amount cannot be zero or empty", "Interest rate is required", etc.
- Visual indicators (red borders, inline error text) should appear next to the problematic field(s)

**Status**: UX/Validation Bug - Requires frontend validation improvements
**Test Status**: Test validates dialog appears but cannot verify specific field guidance

### 3. Field should be marked as mandatory with * sign to indicate the user

**Expected Behaviour**: fields should be marked as mandatory with * or any other way 

## Test Scenarios

The project tests the following scenarios (utils/testData.ts):
1. Zero principal and rate
2. 1000 principal at 5% Daily
3. 2500 principal at 10% Monthly
4. 5000 principal at 15% Yearly

Additional edge case tests:
- Negative principal amounts
- Very large principal amounts (999,999,999)
- Weekly duration handling

## Best Practices Implemented

1. **Page Object Model**: Separates page logic from test logic
2. **Type Safety**: Uses TypeScript for better code quality
3. **Reusable Utilities**: Centralised calculation and test data
4. **CI/CD Integration**: Automated testing on code changes
5. **Detailed Reporting**: HTML reports with screenshots and traces
6. **Error Handling**: Validates dialog messages and edge cases

## Credentials

**Note**: Credentials are hardcoded in `LoginPage.ts`. For production:
- Use environment variables
- Implement secure credential management
- Never commit sensitive data to version control

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure tests pass locally
4. Submit a pull request

## Support

For issues or questions, please create an issue in the repository.