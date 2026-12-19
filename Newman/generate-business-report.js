#!/usr/bin/env node
/**
 * Business-friendly Newman HTML report generator.
 *
 * Usage:
 *   node Newman/generate-business-report.js Reports/newman-results.json Reports/business-api-test-report.html
 *
 * The report deliberately separates:
 *   1) Newman assertion outcome (what the automated checks reported)
 *   2) API/business assessment (whether the observed behavior is suitable)
 *
 * It does not print request headers, tokens, or raw request/response bodies.
 */
const fs = require("fs");
const path = require("path");

const input = process.argv[2] || "Reports/newman-results.json";
const output = process.argv[3] || "Reports/business-api-test-report.html";

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}
if (!fs.existsSync(input)) fail(`Input JSON not found: ${input}`);

const report = JSON.parse(fs.readFileSync(input, "utf8"));
const executions = report?.run?.executions;
if (!Array.isArray(executions)) fail("This file does not contain run.executions. Generate a Newman JSON report first.");

const setupName = "00 - Setup Negative Test Booking";
const validNames = new Set([
  "POST - Generate Auth Token",
  "POST - Create New Booking",
  "GET - Get All Booking IDs",
  "GET - Get Booking By ID",
  "PUT - Update Existing Booking",
  "PATCH - Partial Update Booking",
  "DELETE - Delete Existing Booking"
]);

// These are explicit business interpretations of the current test suite.
// Review them against the API contract before treating them as final acceptance criteria.
const issueNotes = {
  "03 - GET - Malformed Booking ID": {
    assessment: "DEFECT",
    expected: "A client-error response (400 or 404) for a malformed identifier.",
    impact: "Malformed input was not rejected with the expected client-error response.",
    recommendation: "Validate the booking ID format and return a documented 4xx response."
  },
  "05 - POST - Missing Mandatory Fields": {
    assessment: "REVIEW",
    expected: "A 4xx validation response identifying missing required fields.",
    impact: "The API returned HTTP 500 for invalid client input. The current automated assertion accepts this, but a server-error response is not a suitable validation outcome.",
    recommendation: "Tighten the assertion to require the documented 4xx response and return a clear validation message."
  },
  "06 - POST - Missing Firstname": {
    assessment: "DEFECT",
    expected: "A 4xx validation response for a missing required firstname.",
    impact: "The API returned HTTP 500 instead of a client-validation response.",
    recommendation: "Validate required fields and return a documented 4xx response."
  },
  "07 - POST - Invalid Data Types": {
    assessment: "REVIEW",
    expected: "A documented validation response for values with invalid data types.",
    impact: "The API returned HTTP 200 and the current assertions pass. Confirm whether type coercion or acceptance is permitted by the API contract; otherwise this is a validation gap.",
    recommendation: "Confirm the contract and add assertions for the required type-validation behavior."
  },
  "08 - POST - Invalid Booking Date Format": {
    assessment: "DEFECT",
    expected: "A 4xx validation response; invalid dates must not be accepted or normalized into invalid date values.",
    impact: "The API returned HTTP 200 and the response contained invalid date values.",
    recommendation: "Validate date formats and reject invalid dates with a documented 4xx response."
  },
  "12 - PUT - Invalid Data Types": {
    assessment: "DEFECT",
    expected: "A 4xx validation response for invalid field data types.",
    impact: "The API returned HTTP 500, indicating an unhandled server-side error for invalid client input.",
    recommendation: "Add request validation and return a documented 4xx response."
  },
  "13 - PUT - Invalid Booking Date Format": {
    assessment: "DEFECT",
    expected: "A 4xx validation response; invalid dates must not be accepted or stored.",
    impact: "The API returned HTTP 200 and the response contained invalid date values.",
    recommendation: "Validate date formats and reject invalid dates with a documented 4xx response."
  }
};

function normalize(s) {
  return String(s || "").replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
function statusCode(execution) {
  return execution?.response?.code ?? "No response";
}
function failedAssertions(execution) {
  return (execution.assertions || []).filter(a => a.error);
}
function assertionCount(execution) {
  return (execution.assertions || []).length;
}
function automationStatus(execution) {
  return failedAssertions(execution).length ? "FAIL" : "PASS";
}
function classify(execution) {
  const name = normalize(execution?.item?.name);
  if (name === setupName) return "SETUP";
  if (validNames.has(name)) return "VALID";
  if (issueNotes[name]) return "ISSUE";
  return "NEGATIVE_PASS";
}
function apiAssessment(execution, group) {
  const name = normalize(execution?.item?.name);
  if (group === "VALID") return { label: "ACCEPTABLE", note: "Valid-flow assertions passed; confirm business rules against the API contract." };
  if (issueNotes[name]) return issueNotes[name];
  if (group === "NEGATIVE_PASS") return {
    assessment: "EXPECTED",
    expected: "The invalid or unauthorized request should be rejected according to the API contract.",
    impact: "The automated assertions passed for this negative scenario.",
    recommendation: "Retain this check and verify the expected status code against the published API contract."
  };
  return { label: "SETUP", note: "Prerequisite request used to prepare the negative-test data; not counted as a business scenario." };
}
function row(execution, index) {
  const name = normalize(execution?.item?.name);
  const group = classify(execution);
  const fails = failedAssertions(execution);
  const assessment = apiAssessment(execution, group);
  const expected = assessment.expected || (group === "VALID" ? "Successful response and valid business data." : "See API contract.");
  const actual = `HTTP ${statusCode(execution)}${execution?.response?.status ? ` (${execution.response.status})` : ""}`;
  const remarks = group === "ISSUE"
    ? assessment.impact
    : fails.length
      ? fails.map(a => a.error?.message || a.name || "Assertion failed").join("; ")
      : group === "SETUP" ? assessment.note : assessment.note || "All recorded assertions passed.";
  return {
    index: index + 1, name, group,
    http: statusCode(execution),
    assertions: assertionCount(execution),
    failed: fails.length,
    automation: automationStatus(execution),
    assessment: assessment.assessment || assessment.label || "REVIEW",
    expected, actual, remarks,
    recommendation: assessment.recommendation || ""
  };
}

const rows = executions.map(row);
const totals = rows.reduce((a, r) => {
  a.requests++;
  a.assertions += r.assertions;
  a.assertionFailures += r.failed;
  if (r.automation === "PASS") a.assertionPasses += r.assertions;
  else a.assertionPasses += r.assertions - r.failed;
  if (r.group === "VALID") a.valid++;
  if (r.group === "NEGATIVE_PASS") a.negativePass++;
  if (r.group === "ISSUE") a.negativeIssues++;
  if (r.group === "SETUP") a.setup++;
  if (r.failed) a.requestsWithAssertionFailures++;
  return a;
}, { requests: 0, assertions: 0, assertionPasses: 0, assertionFailures: 0, requestsWithAssertionFailures: 0, valid: 0, negativePass: 0, negativeIssues: 0, setup: 0 });

const pct = totals.assertions ? (totals.assertionPasses / totals.assertions * 100).toFixed(1) : "0.0";
const generatedAt = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

function tableRows(group) {
  return rows.filter(r => r.group === group).map(r => `
    <tr>
      <td>${r.index}</td>
      <td><strong>${esc(r.name)}</strong></td>
      <td>${esc(r.expected)}</td>
      <td>${esc(r.actual)}</td>
      <td><span class="pill ${r.automation === "PASS" ? "good" : "bad"}">${r.automation}</span></td>
      <td><span class="pill ${r.assessment === "DEFECT" ? "bad" : r.assessment === "REVIEW" ? "warn" : "good"}">${esc(r.assessment)}</span></td>
      <td>${esc(r.remarks)}</td>
    </tr>`).join("");
}
function section(title, intro, group) {
  const subset = rows.filter(r => r.group === group);
  if (!subset.length) return "";
  return `<section><h2>${esc(title)}</h2><p class="muted">${esc(intro)}</p>
    <div class="table-wrap"><table><thead><tr>
      <th>#</th><th>Test case</th><th>Expected result</th><th>Actual result</th>
      <th>Automation</th><th>API assessment</th><th>Business interpretation</th>
    </tr></thead><tbody>${tableRows(group)}</tbody></table></div></section>`;
}
const failedDetail = rows.filter(r => r.failed).map(r => {
  const e = executions[r.index - 1];
  return `<li><strong>${esc(r.name)}</strong>: ${failedAssertions(e).map(a => esc(a.error?.message || a.name || "Assertion failed")).join("; ")}</li>`;
}).join("");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>API Test Execution - Business Report</title>
<style>
:root{font-family:Arial,Helvetica,sans-serif;color:#202938;background:#f4f6f9}
body{margin:0;padding:28px}.report{max-width:1500px;margin:auto;background:#fff;padding:34px;border-radius:12px;box-shadow:0 4px 22px #15223812}
h1{margin:0 0 6px;font-size:27px;color:#152b4a}h2{font-size:19px;margin:30px 0 7px;color:#19385e}
p{line-height:1.5}.muted,.meta{color:#64748b}.meta{font-size:12px;margin-bottom:24px}
.metrics{display:grid;grid-template-columns:repeat(5,minmax(130px,1fr));gap:12px;margin:22px 0}
.metric{background:#f4f7fb;border:1px solid #e3e9f1;border-radius:9px;padding:15px}.metric b{display:block;font-size:25px;color:#173b66}.metric span{font-size:12px;color:#64748b}
.table-wrap{overflow-x:auto;border:1px solid #e5eaf0;border-radius:8px}table{width:100%;border-collapse:collapse;font-size:12px;min-width:1050px}
th{background:#edf2f8;text-align:left;color:#334155}th,td{padding:10px;border-bottom:1px solid #e8edf3;vertical-align:top;line-height:1.45}
tr:last-child td{border-bottom:0}.pill{display:inline-block;padding:4px 8px;border-radius:20px;font-size:10px;font-weight:bold}
.good{background:#e7f6ed;color:#17633a}.bad{background:#fdecec;color:#a12626}.warn{background:#fff4dc;color:#8a5a00}
.callout{background:#fff8e8;border-left:4px solid #e0a32b;padding:12px 15px;margin:16px 0;line-height:1.5}
ul{line-height:1.6}.footer{margin-top:30px;padding-top:14px;border-top:1px solid #e5eaf0;font-size:11px;color:#64748b}
@media(max-width:850px){body{padding:10px}.report{padding:18px}.metrics{grid-template-columns:repeat(2,1fr)}}
@media print{body{background:#fff;padding:0}.report{box-shadow:none;padding:10px}.table-wrap{overflow:visible}table{min-width:0;font-size:9px}th,td{padding:6px}.metric{break-inside:avoid}section{break-inside:avoid}}
</style></head><body><main class="report">
<h1>API Test Execution Report</h1>
<p class="muted">Business-facing summary of valid workflows, negative testing, and API validation observations.</p>
<div class="meta">Generated: ${esc(generatedAt)} · Source: ${esc(path.basename(input))} · Requests executed: ${totals.requests}</div>
<div class="metrics">
  <div class="metric"><b>${totals.requests}</b><span>Total requests</span></div>
  <div class="metric"><b>${totals.valid}</b><span>Valid-flow scenarios</span></div>
  <div class="metric"><b>${totals.negativePass}</b><span>Negative scenarios handled as expected</span></div>
  <div class="metric"><b>${totals.negativeIssues}</b><span>Negative scenarios needing API attention</span></div>
  <div class="metric"><b>${pct}%</b><span>Assertion pass rate (${totals.assertionPasses}/${totals.assertions})</span></div>
</div>
<p><strong>Executive summary:</strong> ${totals.requests} requests were executed, including ${totals.valid} valid-flow scenarios, ${totals.negativePass + totals.negativeIssues} negative scenarios, and ${totals.setup} setup prerequisite. Newman recorded ${totals.assertionPasses} passing and ${totals.assertionFailures} failing assertions across ${totals.assertions} assertions. ${totals.requestsWithAssertionFailures} requests contain at least one failed assertion.</p>
<div class="callout"><strong>How to read this report:</strong> “Automation” shows whether the assertions currently written in the collection passed. “API assessment” is a separate business/quality interpretation. An automation PASS does not automatically mean the API behavior is desirable; permissive assertions may need review.</div>
${section("1. Valid Scenarios", "Successful authentication and booking workflows using valid inputs.", "VALID")}
${section("2. Negative Scenarios to Pass", "Invalid, missing, or unauthorized inputs for which the current automated checks passed. Confirm status-code expectations against the API contract.", "NEGATIVE_PASS")}
${section("3. Negative Scenarios Failed by API", "Scenarios where the observed behavior indicates a validation concern or where the current assertions failed.", "ISSUE")}
<section><h2>Failed automation assertions</h2>
<p class="muted">These are the individual requests with one or more failed Newman assertions.</p>
${failedDetail ? `<ul>${failedDetail}</ul>` : "<p>None.</p>"}
</section>
<section><h2>Recommended follow-up</h2><ul>
<li>Return documented 4xx validation responses for malformed, missing, or incorrectly typed client input instead of HTTP 500.</li>
<li>Reject invalid date formats; do not return HTTP 200 with invalid date values.</li>
<li>Review the assertions for “Missing Mandatory Fields” and “Invalid Data Types”; they currently allow behavior that may not meet business validation expectations.</li>
<li>Confirm whether HTTP 405 is the contractually correct response for update/delete requests targeting a non-existent booking.</li>
<li>Agree expected status codes and validation rules with the API owner, then update the tests to reflect the approved contract—not merely to improve the pass rate.</li>
</ul></section>
<div class="footer">This report excludes raw request/response bodies, headers, and authentication tokens. API assessments are based on the current test names, observed responses, and stated expectations; validate them against the authoritative API specification before sign-off.</div>
</main></body></html>`;

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, html, "utf8");
console.log(`Business report created: ${output}`);
console.log(`Requests: ${totals.requests}; assertions: ${totals.assertions}; passed: ${totals.assertionPasses}; failed: ${totals.assertionFailures}`);
console.log(`Valid: ${totals.valid}; negative handled: ${totals.negativePass}; negative API issues: ${totals.negativeIssues}; setup: ${totals.setup}`);
