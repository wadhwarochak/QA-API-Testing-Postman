# API Testing — 100 Important Use Cases

A practical checklist for designing API test coverage. Use the API specification, business rules and security requirements to decide the expected result for each case.

**Priority guide**
- **P0 – Critical:** Core business flow, access control, data integrity.
- **P1 – High:** Important validation, error handling and common edge cases.
- **P2 – Medium:** Additional boundary, reliability and integration coverage.
- **P3 – Specialized:** Environment-dependent or advanced scenarios.

## 1. HTTP response and protocol (API-001–010)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-001 | Successful GET request | Expected 2xx status and valid response | P0 |
| API-002 | Successful POST request | Resource created; contract-defined status, often 201 | P0 |
| API-003 | Successful PUT/PATCH request | Update accepted with contract-defined status | P0 |
| API-004 | Successful DELETE request | Deletion acknowledged with contract-defined status | P0 |
| API-005 | Bad request | Invalid request receives appropriate 4xx response | P1 |
| API-006 | Unauthenticated request | Missing credentials are rejected | P0 |
| API-007 | Forbidden request | Authenticated user without permission is rejected | P0 |
| API-008 | Unknown resource | Non-existent resource returns appropriate not-found response | P1 |
| API-009 | Unsupported HTTP method | Unsupported method is rejected | P2 |
| API-010 | Response-time threshold | Response meets agreed service threshold | P1 |

## 2. Response structure and schema (API-011–020)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-011 | Valid JSON response | Response parses as valid JSON | P0 |
| API-012 | Correct root structure | Object/array matches API contract | P0 |
| API-013 | Required fields | All mandatory response fields exist | P0 |
| API-014 | Optional fields | Optional fields follow documented behavior | P2 |
| API-015 | Null handling | Nullability matches schema | P1 |
| API-016 | Data types | Values match declared types | P0 |
| API-017 | Nested objects | Nested structure and properties are correct | P1 |
| API-018 | Array structure | Array items have expected structure and types | P1 |
| API-019 | Unexpected fields | Additional fields follow contract policy | P2 |
| API-020 | Sensitive fields | Passwords, secrets and restricted data are not exposed | P0 |

## 3. Business data validation (API-021–030)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-021 | Exact field value | Returned value matches expected business value | P0 |
| API-022 | Mandatory text field | Required text is present and non-empty | P0 |
| API-023 | Numeric amount | Amount follows valid numeric and business rules | P0 |
| API-024 | Boolean field | Boolean values are true/false, not strings | P1 |
| API-025 | Enumerated value | Status/category belongs to allowed values | P1 |
| API-026 | Minimum text length | Minimum length rule is enforced | P1 |
| API-027 | Maximum text length | Maximum length rule is enforced | P1 |
| API-028 | Numeric range | Value is within permitted range | P1 |
| API-029 | Date format | Date follows documented format and is a real date | P1 |
| API-030 | Date relationship | Start/end dates satisfy business chronology | P0 |

## 4. CRUD and data consistency (API-031–040)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-031 | Create resource | New resource is created with correct response | P0 |
| API-032 | Capture generated ID | Identifier is returned and can be reused | P0 |
| API-033 | Retrieve created resource | GET returns the newly created resource | P0 |
| API-034 | Full update | PUT updates all intended fields | P0 |
| API-035 | Partial update | PATCH updates only intended fields | P0 |
| API-036 | Unchanged fields | Fields not targeted by update remain unchanged | P0 |
| API-037 | Delete resource | DELETE follows the API contract | P0 |
| API-038 | Retrieve deleted resource | Deleted resource is no longer available, where expected | P0 |
| API-039 | Duplicate creation | Duplicate handling follows uniqueness rules | P1 |
| API-040 | Read-after-write consistency | Subsequent read reflects successful write | P0 |

## 5. Negative and input validation (API-041–055)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-041 | Missing mandatory field | Request is rejected with useful validation error | P0 |
| API-042 | Null input | Null is accepted/rejected according to schema | P1 |
| API-043 | Empty string | Empty value follows field validation rules | P1 |
| API-044 | Invalid email | Invalid email format is rejected | P1 |
| API-045 | Incorrect data type | Wrong type is rejected or safely handled | P0 |
| API-046 | Negative numeric value | Negative value follows business rules | P1 |
| API-047 | Special characters | Input is safely handled; no injection or corruption | P1 |
| API-048 | Invalid date | Impossible or malformed date is rejected | P1 |
| API-049 | Invalid date range | Invalid chronology is rejected | P0 |
| API-050 | Invalid resource ID | Malformed or unknown ID is handled correctly | P1 |
| API-051 | Oversized input | Length/size limits are enforced safely | P1 |
| API-052 | Malformed JSON | Invalid JSON receives a clear client error | P1 |
| API-053 | Unsupported content type | Unsupported media type is handled correctly | P2 |
| API-054 | Invalid enum | Unknown status/category is rejected | P1 |
| API-055 | Unexpected extra fields | Extra fields are rejected or ignored as documented | P2 |

## 6. Boundary, pagination, sorting and filtering (API-056–070)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-056 | Default pagination | Default page/limit is correct | P1 |
| API-057 | Custom page size | Requested page size is respected or capped | P1 |
| API-058 | No matching records | Empty result has correct structure | P1 |
| API-059 | Page number | Correct page metadata is returned | P1 |
| API-060 | Total count | Total count matches the result set definition | P1 |
| API-061 | First page | First page returns expected records | P1 |
| API-062 | Last page | Last page handles remaining records correctly | P1 |
| API-063 | Zero page size | Zero limit is rejected or normalized as documented | P2 |
| API-064 | Negative page number | Negative page is rejected or normalized as documented | P2 |
| API-065 | Ascending sort | Results are sorted ascending | P1 |
| API-066 | Descending sort | Results are sorted descending | P1 |
| API-067 | Filter results | Every returned record satisfies filter criteria | P1 |
| API-068 | Search results | Search returns relevant matching records | P1 |
| API-069 | Minimum boundary | Minimum allowed value is accepted; below-minimum is rejected | P1 |
| API-070 | Maximum boundary | Maximum allowed value is accepted; above-maximum is rejected | P1 |

## 7. Authentication and authorization (API-071–080)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-071 | Valid credentials | Authenticated request succeeds | P0 |
| API-072 | Missing token | Request is rejected | P0 |
| API-073 | Invalid token | Request is rejected | P0 |
| API-074 | Expired token | Expired credentials are rejected | P0 |
| API-075 | Insufficient permissions | User receives forbidden response | P0 |
| API-076 | Role-based access | Roles can access only permitted resources/actions | P0 |
| API-077 | Token generation | Token is returned securely after successful authentication | P0 |
| API-078 | Token type | Token type matches contract | P2 |
| API-079 | Token expiry | Expiration metadata is correct and enforced | P1 |
| API-080 | Sensitive data exposure | Credentials and secrets are not returned or logged | P0 |

## 8. Performance and reliability (API-081–090)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-081 | Response time | Meets agreed latency threshold | P1 |
| API-082 | Response size | Response size is within expected limits | P2 |
| API-083 | Empty response handling | Empty body is handled according to status/contract | P2 |
| API-084 | Required headers | Required response headers exist | P1 |
| API-085 | Content type | Response media type is correct | P1 |
| API-086 | Cache behavior | Cache headers and behavior match requirements | P2 |
| API-087 | Rate limiting | Excessive requests are throttled as documented | P1 |
| API-088 | Rate-limit headers | Quota/reset metadata is correct where provided | P2 |
| API-089 | Health endpoint | Health check reports service availability | P1 |
| API-090 | Server error handling | Unexpected server errors are not returned for valid requests | P0 |

## 9. Integration and events (API-091–100)

| ID | Use case | Expected validation | Priority |
|---|---|---|---|
| API-091 | Downstream service call | Dependent service result is handled correctly | P1 |
| API-092 | External reference ID | External identifier is captured and mapped correctly | P1 |
| API-093 | Correlation ID | Request trace/correlation ID is propagated | P2 |
| API-094 | Transaction ID | Transaction identifier is returned or propagated | P1 |
| API-095 | Event publishing | Expected event is published with correct payload | P1 |
| API-096 | Webhook acknowledgement | Webhook sender receives expected acknowledgement | P1 |
| API-097 | Idempotency | Repeated request with same idempotency key does not duplicate action | P0 |
| API-098 | Duplicate event | Duplicate event is safely detected or handled | P1 |
| API-099 | Asynchronous processing | Accepted request can be tracked to completion | P1 |
| API-100 | Integration failure | Downstream failure is handled, surfaced and recoverable as specified | P0 |

## Suggested implementation order

1. Start with core flows: API-001–040.
2. Add negative and boundary coverage: API-041–070.
3. Add authentication and authorization: API-071–080.
4. Add performance, reliability and integration: API-081–100.

## Important coverage distinctions

- **API response validation:** Checks status, headers, schema, values and business rules in the response.
- **Data-driven testing:** Runs the same test with multiple input records, such as CSV or JSON.
- **Database validation:** Checks persisted records, relationships, transactions and reconciliation using database access.
- **Performance testing:** Measures behavior under load; a single response-time assertion is not load testing.
- **Integration testing:** Verifies behavior across dependent services, events and webhooks.

A test case should have a unique ID, preconditions, request data, expected result, actual result, status and defect reference.
