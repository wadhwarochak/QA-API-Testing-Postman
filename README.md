![QA API Testing using Postman](assets/project-logo.png)

# QA API Testing & Automation Framework

A portfolio-oriented REST API testing framework built using **Postman, JavaScript, Newman and GitHub Actions**.

## Project Overview

This project demonstrates end-to-end API testing and automation practices using the RESTful Booker API.

The framework covers functional API testing, authentication, response validation, negative testing, data-driven testing, automated execution, business-friendly reporting and CI/CD integration.

**API Under Test:** [RESTful Booker](https://restful-booker.herokuapp.com/apidoc/index.html)

## Technology Stack

| Technology | Purpose |
|---|---|
| Postman | API testing and collection management |
| JavaScript | Test scripts and assertions |
| Newman | Command-line collection execution |
| Newman HTML Extra | HTML test reporting |
| GitHub Actions | CI/CD automation |
| Node.js & npm | Runtime and dependency management |
| Python | Business report email automation |
| JSON / XML | Test data and machine-readable reports |
| Gmail SMTP | Automated email delivery |

## Testing Scope

- HTTP methods: GET, POST, PUT, PATCH and DELETE
- Authentication and token management
- HTTP status code validation
- Response body and header validation
- JSON schema validation
- Positive and negative testing
- Boundary value testing
- Dynamic test data generation
- Request chaining and environment variables
- Data-driven testing using JSON and CSV
- Response time validation
- Error handling and negative API scenarios

## Automation & CI/CD

- Automated Postman collection execution using Newman
- Command-line execution using npm scripts
- HTML, JSON and JUnit test report generation
- GitHub Actions workflow integration
- Automated execution on push, pull requests and manual triggers
- CI pipeline failure handling based on test results
- Automated report generation even when API assertions fail
- Uploading test reports as GitHub Actions artifacts
- Automated email delivery of business-friendly HTML reports
- HTML report embedded in the email body and attached as a file

## Project Execution Evidence

### 1. Business API Test Execution Report

Executive summary covering total API requests, assertion results, scenario-wise execution, API observations and recommended follow-up actions.

![Business Execution Report](Documentation/Screenshots/01-business-execution-report.png)

### 2. GitHub Actions CI/CD Pipeline

Automated Newman execution, business report generation, artifact publishing and email delivery through GitHub Actions.

![GitHub Actions Pipeline](Documentation/Screenshots/02-github-actions-pipeline.png)

### 3. Newman Execution Dashboard

Execution metrics including total requests, assertions, passed and failed assertions, average response time and execution duration.

![Newman Execution Dashboard](Documentation/Screenshots/03-newman-execution-dashboard.png)

### 4. Automated Email Report

Business-friendly HTML execution report delivered automatically through email, with the report displayed in the email body and included as an attachment.

![Automated Email Report](Documentation/Screenshots/04-automated-email-report.png)

## Test Execution Summary

The documented execution produced the following results:

| Metric | Result |
|---|---:|
| Total API requests | 24 |
| Assertions executed | 99 |
| Assertions passed | 90 |
| Assertions failed | 9 |
| Assertion pass rate | 90.9% |
| Valid-flow scenarios | 7 |
| Negative scenarios handled as expected | 9 |
| Negative scenarios requiring API attention | 7 |

**Note:** Automation results and API quality assessments are evaluated separately. A passing assertion does not necessarily mean that the API behavior is desirable; permissive assertions may require further review.

## Project Structure

```text
QA-API-Testing-Postman/
│
├── assets/
│   └── project-logo.png
│
├── Collections/
│   └── RESTful_Booker_API.postman_collection.json
│
├── Environments/
│   └── QA.postman_environment.json
│
├── TestData/
│
├── Newman/
│   └── generate-business-report.js
│
├── Reports/
│
├── Documentation/
│   └── Screenshots/
│       ├── 01-business-execution-report.png
│       ├── 02-github-actions-pipeline.png
│       ├── 03-newman-execution-dashboard.png
│       └── 04-automated-email-report.png
│
├── .github/
│   └── workflows/
│       └── api-tests.yml
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Local Setup & Execution

### Prerequisites

- Node.js
- npm
- Git
- Postman (optional for importing and manually executing the collection)

### 1. Clone the repository

```bash
git clone https://github.com/wadhwarochak/QA-API-Testing-Postman.git
cd QA-API-Testing-Postman
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Execute API tests

```bash
npm test
```

### 4. Generate HTML test report

```bash
npm run test:report
```

### 5. Generate JUnit report

```bash
npm run test:junit
```

### 6. Generate business-friendly HTML report

After generating the Newman JSON report:

```bash
node Newman/generate-business-report.js Reports/newman-results.json Reports/business-api-test-report.html
```

Generated reports are available in the `Reports/` directory.

## GitHub Actions & Email Configuration

The project uses GitHub Actions to automate API test execution and reporting.

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Executes the Postman collection using Newman.
5. Generates JSON and JUnit reports.
6. Generates a business-friendly HTML report.
7. Uploads reports as workflow artifacts.
8. Sends the business report through Gmail SMTP.

### Required GitHub Secrets

Configure the following repository secrets under:

**Settings → Secrets and variables → Actions**

| Secret | Description |
|---|---|
| `MAIL_USERNAME` | Gmail account used for sending reports |
| `MAIL_APP_PASSWORD` | Gmail App Password for SMTP authentication |

Never store email credentials or App Passwords directly in the repository.

## Key Learning Outcomes

- API test design and validation using Postman
- JavaScript-based automated assertions
- Positive and negative API testing
- Dynamic data handling and request chaining
- Command-line API automation using Newman
- HTML and JUnit reporting
- CI/CD pipeline implementation using GitHub Actions
- Automated email notifications and report distribution
- Analysis of API failures and quality observations

## Development Roadmap

| Phase | Deliverable | Status |
|---|---|---|
| 1 | Repository setup and documentation | Completed |
| 2 | Postman collections and environments | Completed |
| 3 | Functional API testing | Completed |
| 4 | Advanced validations and negative testing | Completed |
| 5 | Data-driven testing | Implemented |
| 6 | Newman automation and reporting | Completed |
| 7 | GitHub Actions CI/CD | Completed |
| 8 | Automated email reporting | Completed |
| 9 | Portfolio documentation and evidence | Completed |

---

## Project Information

**Project Status:** Completed

**Author:** [Rochak Wadhwa](https://github.com/wadhwarochak)

**Repository:** [QA-API-Testing-Postman](https://github.com/wadhwarochak/QA-API-Testing-Postman)

**API Documentation:** [RESTful Booker API](https://restful-booker.herokuapp.com/apidoc/index.html)
