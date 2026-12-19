
const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "../Reports/newman-results.json");
const outputFile = path.join(__dirname, "../Reports/email-summary.html");

const report = JSON.parse(fs.readFileSync(inputFile, "utf8"));

const executions = report.run.executions || [];
const stats = report.run.stats || {};

const negativePassed = new Set([
  "01 - GET - Invalid Booking ID",
  "02 - GET - Non-Existent Booking ID",
  "04 - GET - Negative Booking ID",
  "09 - PUT - Invalid Authentication Token",
  "10 - PUT - Missing Authentication Token",
  "11 - PUT - Update Non-Existent Booking",
  "14 - DELETE - Without Authentication",
  "15 - DELETE - Delete Non-Existent Booking",
  "16 - DELETE - Invalid Authentication Token"
]);

const negativeFailed = new Set([
  "03 - GET - Malformed Booking ID",
  "05 - POST - Missing Mandatory Fields",
  "06 - POST - Missing Firstname",
  "07 - POST - Invalid Data Types",
  "08 - POST - Invalid Booking Date Format",
  "12 - PUT - Invalid Data Types",
  "13 - PUT - Invalid Booking Date Format"
]);

const scenarios = executions.map((execution) => {
  const request = execution.request || {};
  const response = execution.response || {};
  const assertions = execution.assertions || [];

  const name = execution.item?.name || "Unnamed scenario";
  const method = request.method || "N/A";
  const statusCode = response.code || "No response";
  const responseTime = response.responseTime ?? "N/A";

  const folderName = execution.item?.parent?.name || "";
  const isNegative = folderName.includes("Negative Testing");

  const failedAssertions = assertions.filter(
    (assertion) => assertion.error
  );

  let category = "Valid";
  let classification = "Valid scenario";

  if (isNegative) {
    if (name.startsWith("00 - Setup")) {
      category = "Setup";
      classification = "Setup prerequisite";
    } else if (negativePassed.has(name)) {
      category = "Negative Pass";
      classification = "API correctly rejected invalid input";
    } else if (negativeFailed.has(name)) {
      category = "Negative Fail";
      classification = "API validation issue";
    } else {
      category = "Review";
      classification = "Requires manual review";
    }
  }

  return {
    name,
    method,
    statusCode,
    responseTime,
    category,
    classification,
    failedAssertions: failedAssertions.map(
      (assertion) => assertion.error?.test || "Assertion failed"
    )
  };
});

const validScenarios = scenarios.filter(
  (scenario) => scenario.category === "Valid"
);

const negativePassScenarios = scenarios.filter(
  (scenario) => scenario.category === "Negative Pass"
);

const negativeFailScenarios = scenarios.filter(
  (scenario) => scenario.category === "Negative Fail"
);

const setupScenarios = scenarios.filter(
  (scenario) => scenario.category === "Setup"
);

const totalRequests = stats.requests?.total ?? executions.length;
const totalAssertions = stats.assertions?.total ?? 0;
const failedAssertions = stats.assertions?.failed ?? 0;
const passedAssertions = totalAssertions - failedAssertions;
const averageResponseTime = report.run.timings?.responseAverage ?? "N/A";
const totalDuration = report.run.timings?.completed
  ? (
      report.run.timings.completed -
      report.run.timings.started
    ) / 1000
  : "N/A";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderTable(items) {
  if (!items.length) {
    return "<p>No scenarios recorded.</p>";
  }

  const rows = items.map((scenario) => `
    <tr>
      <td>${escapeHtml(scenario.name)}</td>
      <td>${escapeHtml(scenario.method)}</td>
      <td>${escapeHtml(scenario.statusCode)}</td>
      <td>${escapeHtml(scenario.responseTime)} ms</td>
      <td>${escapeHtml(scenario.classification)}</td>
    </tr>
  `).join("");

  return `
    <table>
      <thead>
        <tr>
          <th>Scenario</th>
          <th>Method</th>
          <th>HTTP Status</th>
          <th>Response Time</th>
          <th>Assessment</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>API Testing Execution Summary</title>
<style>
  body {
    margin: 0;
    padding: 30px;
    background: #f3f5f9;
    color: #263445;
    font-family: Arial, sans-serif;
  }
  .container {
    max-width: 1100px;
    margin: auto;
    background: #ffffff;
    padding: 32px;
    border-radius: 12px;
  }
  h1 { color: #17365d; margin-bottom: 8px; }
  h2 {
    color: #17365d;
    border-bottom: 2px solid #dce4ef;
    padding-bottom: 10px;
    margin-top: 34px;
  }
  .subtitle { color: #65758b; }
  .metrics {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin: 28px 0;
  }
  .metric {
    background: #f3f6fa;
    padding: 18px;
    border-radius: 8px;
  }
  .metric strong {
    display: block;
    font-size: 28px;
    color: #17365d;
    margin-bottom: 5px;
  }
  .metric span { color: #65758b; font-size: 13px; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 14px;
    font-size: 13px;
  }
  th, td {
    padding: 12px 10px;
    border: 1px solid #e1e7ef;
    text-align: left;
  }
  th { background: #edf2f8; color: #17365d; }
  tr:nth-child(even) { background: #fafbfd; }
  .note {
    background: #fff8e8;
    border-left: 4px solid #e2a12b;
    padding: 14px;
    margin-top: 20px;
    line-height: 1.5;
  }
  .footer {
    margin-top: 35px;
    border-top: 1px solid #e1e7ef;
    padding-top: 16px;
    color: #7b8797;
    font-size: 12px;
  }
  @media(max-width: 700px) {
    body { padding: 10px; }
    .container { padding: 16px; }
    .metrics { grid-template-columns: repeat(2, 1fr); }
    table { font-size: 11px; }
    th, td { padding: 7px 5px; }
  }
</style>
</head>
<body>
<div class="container">

  <h1>API Testing Execution Summary</h1>
  <p class="subtitle">
    RESTful Booker API | Automated API Testing with Postman & Newman
  </p>

  <div class="metrics">
    <div class="metric">
      <strong>${totalRequests}</strong>
      <span>Total Requests</span>
    </div>
    <div class="metric">
      <strong>${passedAssertions}</strong>
      <span>Assertions Passed</span>
    </div>
    <div class="metric">
      <strong>${failedAssertions}</strong>
      <span>Assertions Failed</span>
    </div>
    <div class="metric">
      <strong>${averageResponseTime}</strong>
      <span>Average Response Time (ms)</span>
    </div>
  </div>

  <p><strong>Execution duration:</strong> ${escapeHtml(totalDuration)} seconds</p>

  <h2>1. Valid Scenarios</h2>
  <p>Requests using valid data and expected successful API behavior.</p>
  ${renderTable(validScenarios)}

  <h2>2. Negative Scenarios to Pass</h2>
  <p>Invalid inputs that the API correctly rejects according to the current test expectations.</p>
  ${renderTable(negativePassScenarios)}

  <h2>3. Negative Scenarios Failed by API</h2>
  <p>Invalid inputs that the API does not handle as expected. These require investigation.</p>
  ${renderTable(negativeFailScenarios)}

  <div class="note">
    <strong>Important:</strong> A failed negative test indicates that the API
    did not meet the expected validation behavior. It does not mean the
    test automation itself failed to execute.
    HTTP 405 outcomes for non-existent booking updates/deletions are classified
    according to the current test expectations and should be confirmed against
    the API contract.
  </div>

  <p><strong>Setup prerequisite requests:</strong> ${setupScenarios.length}</p>

  <div class="footer">
    Generated automatically using Newman JSON results.
    This summary excludes request headers, authentication tokens and raw request bodies.
  </div>

</div>
</body>
</html>
`;

fs.writeFileSync(outputFile, html, "utf8");

console.log("Email report generated successfully:");
console.log(outputFile);
console.log(`Valid scenarios: ${validScenarios.length}`);
console.log(`Negative scenarios to pass: ${negativePassScenarios.length}`);
console.log(`Negative scenarios failed by API: ${negativeFailScenarios.length}`);
console.log(`Setup prerequisites: ${setupScenarios.length}`);
