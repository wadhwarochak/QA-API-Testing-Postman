# API Testing Concepts — Quick Notes

A concise reference for common API testing concepts, terminology and interview discussions.

## 1. What is an API?

An Application Programming Interface (API) allows software systems to communicate through defined requests and responses.

In HTTP API testing, a client sends a request to an endpoint and validates the server's response and resulting behavior.

## 2. Main parts of an HTTP request

| Part | Meaning | Example |
|---|---|---|
| Method | Operation to perform | GET, POST, PUT, PATCH, DELETE |
| URL | Resource endpoint | `/api/customers/101` |
| Headers | Metadata and context | `Content-Type`, `Authorization` |
| Path parameter | Identifies a resource | `/customers/101` |
| Query parameter | Filters or modifies retrieval | `?status=active&page=1` |
| Request body | Data sent to the API | JSON payload |

## 3. Common HTTP methods

| Method | Typical purpose | Idempotent? |
|---|---|---|
| GET | Retrieve a resource | Yes |
| POST | Create or trigger an operation | Usually no |
| PUT | Replace/update a resource | Yes, by HTTP semantics |
| PATCH | Partially update a resource | Not necessarily |
| DELETE | Delete a resource | Yes, by HTTP semantics |

Idempotency means repeating the same request has the same intended effect as performing it once. The exact API behavior should still be verified.

## 4. Common HTTP status codes

| Code | Meaning | Typical use |
|---|---|---|
| 200 | OK | Successful request |
| 201 | Created | Resource created |
| 202 | Accepted | Processing accepted, often asynchronous |
| 204 | No Content | Successful response with no body |
| 400 | Bad Request | Invalid request |
| 401 | Unauthorized | Missing/invalid authentication |
| 403 | Forbidden | Authenticated but not permitted |
| 404 | Not Found | Resource or route not found |
| 405 | Method Not Allowed | HTTP method unsupported for route |
| 409 | Conflict | State or uniqueness conflict |
| 415 | Unsupported Media Type | Unsupported request content type |
| 422 | Unprocessable Content | Request content fails semantic validation |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server failure |
| 502 | Bad Gateway | Invalid response from upstream |
| 503 | Service Unavailable | Service temporarily unavailable |
| 504 | Gateway Timeout | Upstream did not respond in time |

Status-code expectations must come from the API contract. A 500 response to invalid user input is generally a defect, not a successful negative test.

## 5. Common request and response headers

| Header | Purpose |
|---|---|
| Content-Type | Media type of the request/response body |
| Accept | Response media types the client accepts |
| Authorization | Credentials or access token |
| Cache-Control | Caching directives |
| Location | Often identifies a newly created resource |
| ETag | Resource representation version identifier |
| X-Correlation-ID | Common custom tracing identifier |
| Idempotency-Key | Common custom key to prevent duplicate operations |

Header names and exact behavior vary by API.

## 6. Types of API testing

- **Functional testing:** Does the endpoint perform the intended operation?
- **Positive testing:** Does valid input produce the expected result?
- **Negative testing:** Does invalid input produce the correct error?
- **Boundary testing:** Are minimum, maximum and edge values handled correctly?
- **Schema testing:** Does the response follow its documented structure and types?
- **Authentication testing:** Are credentials required and validated?
- **Authorization testing:** Can users access only permitted resources?
- **Integration testing:** Do dependent services and systems interact correctly?
- **Performance testing:** Does the API meet latency and throughput expectations?
- **Reliability testing:** Does it recover and behave consistently under failures?
- **Data consistency testing:** Do reads and writes preserve expected data relationships?

## 7. Important distinctions

### API response data validation
Checks data returned by the API: values, types, required fields, formats and business rules.

### Data-driven testing
Runs the same test logic repeatedly using multiple input records, for example CSV or JSON datasets.

### Database validation
Checks persisted records, relationships, constraints, transactions and database state. This requires database access or a separate validation layer.

### ETL testing
Validates data extraction, transformation and loading, including source-to-target mapping, completeness, accuracy, duplicates, rejected records and reconciliation.

These activities overlap but are not interchangeable.

## 8. CRUD testing lifecycle

1. **Create:** Send POST and validate creation response.
2. **Read:** GET the created resource and verify values.
3. **Update:** PUT/PATCH and verify changed fields.
4. **Delete:** DELETE and verify the resource's subsequent behavior.

Also test duplicate creation, invalid IDs, missing fields, authorization and read-after-write consistency.

## 9. Authentication vs authorization

- **Authentication:** Who are you? Example: validating a bearer token.
- **Authorization:** What are you allowed to do? Example: checking whether a user role can delete a customer.

A valid login does not automatically mean the user is authorized for every operation.

## 10. Pagination, sorting and filtering

Typical parameters:

```text
GET /api/orders?page=2&limit=20
GET /api/orders?sort=created_at&order=desc
GET /api/orders?status=completed
GET /api/orders?search=keyboard
```

Validate:
- Default and maximum page size.
- First, middle and last pages.
- Empty results.
- No duplicate or missing records across pages.
- Correct sorting direction.
- Filter correctness.
- Invalid or negative page parameters.

## 11. Idempotency

An idempotent operation has the same intended effect when repeated.

For payment/order APIs, an idempotency key may prevent a retry from creating duplicate transactions. Verify both the response and the resulting business state.

## 12. Synchronous vs asynchronous APIs

- **Synchronous:** The response generally contains the completed result.
- **Asynchronous:** The API may return `202 Accepted` and a job/resource ID. The client later polls a status endpoint or receives a callback/event.

For asynchronous tests, verify acceptance, status transitions, completion, timeout behavior and failure handling.

## 13. Webhooks and events

Validate:
- Event payload and schema.
- Signature/authentication where applicable.
- Acknowledgement response.
- Duplicate delivery handling.
- Retry behavior.
- Event ordering where guaranteed.
- Correlation/trace IDs.
- Consumer processing and eventual state.

A 2xx webhook acknowledgement alone does not prove downstream processing completed.

## 14. Performance terminology

- **Response time/latency:** Time taken for a request to receive a response.
- **Throughput:** Requests handled per unit of time.
- **Load testing:** Behavior under expected workload.
- **Stress testing:** Behavior beyond expected workload.
- **Spike testing:** Behavior under sudden traffic changes.
- **Soak testing:** Behavior under sustained load.

A Postman assertion such as “response time below 1 second” checks one response. It is not a replacement for a load-testing tool.

## 15. API security areas

- Authentication and authorization.
- Object-level authorization (can one user access another user's record?).
- Sensitive data exposure.
- Input validation and injection risks.
- Rate limiting and abuse protection.
- TLS/HTTPS usage.
- Token expiry and revocation.
- Secure error messages that do not reveal internals.
- Secret handling in test scripts, logs and CI/CD.

Use only authorized test environments and accounts.

## 16. Test evidence and defect reporting

For each test, capture:
- Test case ID and description.
- Preconditions and test data.
- Endpoint, method and environment.
- Request headers/body (redact secrets).
- Expected result.
- Actual status, headers and response.
- Execution timestamp and correlation ID.
- Pass/fail result.
- Defect ID and supporting evidence, if applicable.

A useful defect report includes reproducible steps, expected vs actual behavior, sanitized request/response and environment details.

## 17. Interview-ready summary

A well-rounded API test strategy covers protocol behavior, response schema, business rules, CRUD lifecycle, negative inputs, boundaries, pagination, authentication, authorization, data consistency, performance, security and integrations. The expected behavior should be derived from the API contract and business requirements, not guessed from common status-code conventions.
