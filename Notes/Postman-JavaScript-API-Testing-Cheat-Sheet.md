# Postman JavaScript API Testing Cheat Sheet

A practical reference of reusable JavaScript assertions for Postman. Add these scripts under **Scripts → Post-response** (formerly the Tests tab).

> These are templates. Adjust field names, values, status codes, and thresholds to match the API contract. Do not accept several status codes unless the contract genuinely permits them.

## 1. HTTP response and protocol (API-001–010)

```javascript
// API-001: HTTP 200
pm.test("Status is 200", () => pm.response.to.have.status(200));

// API-002: HTTP 201
pm.test("Status is 201", () => pm.response.to.have.status(201));

// API-003: HTTP 204
pm.test("Status is 204", () => pm.response.to.have.status(204));

// API-004: HTTP 400
pm.test("Status is 400", () => pm.response.to.have.status(400));

// API-005: HTTP 401
pm.test("Status is 401", () => pm.response.to.have.status(401));

// API-006: HTTP 403
pm.test("Status is 403", () => pm.response.to.have.status(403));

// API-007: HTTP 404
pm.test("Status is 404", () => pm.response.to.have.status(404));

// API-008: HTTP 405
pm.test("Status is 405", () => pm.response.to.have.status(405));

// API-009: HTTP 500
pm.test("Status is 500", () => pm.response.to.have.status(500));

// API-010: Response-time threshold
pm.test("Response time is below 1000 ms", () => {
    pm.expect(pm.response.responseTime).to.be.below(1000);
});
```

## 2. Response structure and schema (API-011–020)

```javascript
const response = pm.response.json();

// API-011: Valid JSON
pm.test("Response is valid JSON", () => pm.response.to.be.json);

// API-012: Object response
pm.test("Response is an object", () => {
    pm.expect(response).to.be.an("object");
});

// API-013: Array response
pm.test("Response is an array", () => {
    pm.expect(response).to.be.an("array");
});

// API-014: Required property exists
pm.test("Booking ID exists", () => {
    pm.expect(response).to.have.property("bookingid");
});

// API-015: Property is not null
pm.test("First name is not null", () => {
    pm.expect(response.firstname).to.not.be.null;
});

// API-016: Number type
pm.test("Booking ID is a number", () => {
    pm.expect(response.bookingid).to.be.a("number");
});

// API-017: String type
pm.test("First name is a string", () => {
    pm.expect(response.firstname).to.be.a("string");
});

// API-018: Nested object
pm.test("Booking dates are an object", () => {
    pm.expect(response.bookingdates).to.be.an("object");
});

// API-019: Non-empty array
pm.test("Response array is not empty", () => {
    pm.expect(response).to.be.an("array").that.is.not.empty;
});

// API-020: Sensitive property is absent
pm.test("Password is not exposed", () => {
    pm.expect(response).to.not.have.property("password");
});
```

## 3. Business data validation (API-021–030)

```javascript
// API-021: Exact value
pm.test("First name matches", () => {
    pm.expect(response.firstname).to.eql("Jim");
});

// API-022: Non-empty string
pm.test("Last name is not empty", () => {
    pm.expect(response.lastname).to.be.a("string").and.not.empty;
});

// API-023: Positive number
pm.test("Total price is positive", () => {
    pm.expect(response.totalprice).to.be.above(0);
});

// API-024: Boolean type
pm.test("Deposit paid is Boolean", () => {
    pm.expect(response.depositpaid).to.be.a("boolean");
});

// API-025: Allowed values
pm.test("Status is allowed", () => {
    pm.expect(["confirmed", "pending", "cancelled"]).to.include(response.status);
});

// API-026: Minimum string length
pm.test("First name has at least 2 characters", () => {
    pm.expect(response.firstname.length).to.be.at.least(2);
});

// API-027: Maximum string length
pm.test("First name is at most 50 characters", () => {
    pm.expect(response.firstname.length).to.be.at.most(50);
});

// API-028: Numeric range
pm.test("Total price is within range", () => {
    pm.expect(response.totalprice).to.be.within(1, 100000);
});

// API-029: Date format (YYYY-MM-DD)
pm.test("Check-in date has expected format", () => {
    pm.expect(response.bookingdates.checkin).to.match(/^\d{4}-\d{2}-\d{2}$/);
});

// API-030: Checkout after check-in
pm.test("Checkout is after check-in", () => {
    const checkIn = new Date(`${response.bookingdates.checkin}T00:00:00Z`);
    const checkOut = new Date(`${response.bookingdates.checkout}T00:00:00Z`);
    pm.expect(checkOut.getTime()).to.be.above(checkIn.getTime());
});
```

## 4. CRUD and data consistency (API-031–040)

```javascript
// API-031: Creation response
pm.test("Resource was created", () => {
    pm.response.to.have.status(201);
    pm.expect(pm.response.json().id).to.exist;
});

// API-032: Save created ID for a later request
const created = pm.response.json();
pm.environment.set("created_id", created.id);

// API-033: Retrieved ID matches saved ID
pm.test("Retrieved resource ID matches", () => {
    pm.expect(pm.response.json().id).to.eql(
        Number(pm.environment.get("created_id"))
    );
});

// API-034: Updated field
pm.test("Updated name is correct", () => {
    pm.expect(pm.response.json().name).to.eql("Updated Name");
});

// API-035: Partial update
pm.test("PATCH changed the requested field", () => {
    pm.expect(pm.response.json().name).to.eql("New Name");
});

// API-036: Unchanged field
pm.test("Unchanged field remains the same", () => {
    pm.expect(pm.response.json().email).to.eql("test@example.com");
});

// API-037: Delete response (choose the contract's expected code)
pm.test("Delete response is successful", () => {
    pm.expect([200, 202, 204]).to.include(pm.response.code);
});

// API-038: Deleted resource cannot be retrieved
pm.test("Deleted resource returns 404", () => {
    pm.response.to.have.status(404);
});

// API-039: Duplicate creation is rejected (contract-specific)
pm.test("Duplicate is rejected", () => {
    pm.expect([400, 409, 422]).to.include(pm.response.code);
});

// API-040: Retrieved value matches submitted value
pm.test("Retrieved name matches expected value", () => {
    pm.expect(pm.response.json().name).to.eql(
        pm.environment.get("expected_name")
    );
});
```

## 5. Negative and input validation (API-041–055)

Use the exact error contract where possible. The status-code lists below are examples, not universal rules.

```javascript
// API-041: Missing mandatory field
pm.test("Missing mandatory field is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-042: Null value
pm.test("Null value is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-043: Empty string
pm.test("Empty string is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-044: Invalid email
pm.test("Invalid email is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-045: Invalid data type
pm.test("Invalid type is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-046: Negative amount
pm.test("Negative amount is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-047: Disallowed special characters
pm.test("Disallowed characters are rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-048: Invalid date
pm.test("Invalid date is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-049: Invalid date range
pm.test("Invalid date range is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-050: Invalid resource ID
pm.test("Invalid resource ID is rejected", () => {
    pm.expect([400, 404]).to.include(pm.response.code);
});

// API-051: Oversized input
pm.test("Oversized input is rejected", () => {
    pm.expect([400, 413, 422]).to.include(pm.response.code);
});

// API-052: Malformed JSON
pm.test("Malformed JSON is rejected", () => {
    pm.expect([400, 415, 422]).to.include(pm.response.code);
});

// API-053: Unsupported content type
pm.test("Unsupported content type is rejected", () => {
    pm.expect([400, 415]).to.include(pm.response.code);
});

// API-054: Invalid enum
pm.test("Invalid enum value is rejected", () => {
    pm.expect([400, 422]).to.include(pm.response.code);
});

// API-055: Unexpected extra fields
pm.test("Extra fields follow the API contract", () => {
    pm.expect([200, 201, 400, 422]).to.include(pm.response.code);
});
```

## 6. Boundary, pagination, sorting and filtering (API-056–070)

Assumed example response: `{ "data": [], "page": 1, "limit": 20, "total": 0 }`.

```javascript
// API-056: Default page size
pm.test("Default page size is respected", () => {
    pm.expect(response.data.length).to.be.at.most(20);
});

// API-057: Custom page size
pm.test("Custom page size is respected", () => {
    pm.expect(response.data.length).to.be.at.most(10);
});

// API-058: Empty result structure
pm.test("No-match result is an empty array", () => {
    pm.expect(response.data).to.be.an("array").that.is.empty;
});

// API-059: Current page
pm.test("Current page is correct", () => {
    pm.expect(response.page).to.eql(2);
});

// API-060: Total count is non-negative
pm.test("Total count is non-negative", () => {
    pm.expect(response.total).to.be.at.least(0);
});

// API-061: First page
pm.test("First page is returned", () => {
    pm.expect(response.page).to.eql(1);
});

// API-062: Page contains no more than limit
pm.test("Page length does not exceed limit", () => {
    pm.expect(response.data.length).to.be.at.most(response.limit);
});

// API-063: Zero page size is rejected or normalized per contract
pm.test("Zero page size follows contract", () => {
    pm.expect([200, 400, 422]).to.include(pm.response.code);
});

// API-064: Negative page number
pm.test("Negative page follows contract", () => {
    pm.expect([200, 400, 422]).to.include(pm.response.code);
});

// API-065: Ascending sort
pm.test("IDs are ascending", () => {
    const ids = response.data.map(item => item.id);
    pm.expect(ids).to.eql([...ids].sort((a, b) => a - b));
});

// API-066: Descending sort
pm.test("IDs are descending", () => {
    const ids = response.data.map(item => item.id);
    pm.expect(ids).to.eql([...ids].sort((a, b) => b - a));
});

// API-067: Filter result
pm.test("All results match active filter", () => {
    pm.expect(response.data.every(item => item.status === "active")).to.be.true;
});

// API-068: Search result
pm.test("At least one result contains keyword", () => {
    pm.expect(response.data.some(item =>
        item.name.toLowerCase().includes("john")
    )).to.be.true;
});

// API-069: Minimum boundary accepted
pm.test("Minimum boundary is accepted", () => {
    pm.response.to.have.status(200);
});

// API-070: Maximum boundary accepted
pm.test("Maximum boundary is accepted", () => {
    pm.response.to.have.status(200);
});
```

## 7. Authentication and authorization (API-071–080)

```javascript
// API-071: Authenticated request
pm.test("Authenticated request succeeds", () => {
    pm.response.to.have.status(200);
});

// API-072: Missing token
pm.test("Missing token is rejected", () => {
    pm.response.to.have.status(401);
});

// API-073: Invalid token
pm.test("Invalid token is rejected", () => {
    pm.response.to.have.status(401);
});

// API-074: Expired token
pm.test("Expired token is rejected", () => {
    pm.response.to.have.status(401);
});

// API-075: Insufficient permissions
pm.test("Insufficient permissions are rejected", () => {
    pm.response.to.have.status(403);
});

// API-076: Authorized role
pm.test("Authorized role can access resource", () => {
    pm.response.to.have.status(200);
});

// API-077: Access token exists
pm.test("Access token is returned", () => {
    pm.expect(response.access_token).to.be.a("string").and.not.empty;
});

// API-078: Token type
pm.test("Token type is Bearer", () => {
    pm.expect(response.token_type).to.eql("Bearer");
});

// API-079: Token expiry
pm.test("Expiry is positive", () => {
    pm.expect(response.expires_in).to.be.above(0);
});

// API-080: Sensitive fields are absent
pm.test("Sensitive fields are not exposed", () => {
    pm.expect(response).to.not.have.property("password");
    pm.expect(response).to.not.have.property("secret");
});
```

## 8. Performance and reliability (API-081–090)

```javascript
// API-081: Response time
pm.test("Response time is below 2 seconds", () => {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

// API-082: Response size
pm.test("Response is below 1 MB", () => {
    pm.expect(pm.response.responseSize).to.be.below(1024 * 1024);
});

// API-083: Non-empty response body
pm.test("Response body is not empty", () => {
    pm.expect(pm.response.text()).to.not.be.empty;
});

// API-084: Content-Type header exists
pm.test("Content-Type header exists", () => {
    pm.expect(pm.response.headers.get("Content-Type")).to.exist;
});

// API-085: JSON content type
pm.test("Content-Type indicates JSON", () => {
    pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// API-086: Cache-Control header (only where required)
pm.test("Cache-Control header exists", () => {
    pm.expect(pm.response.headers.get("Cache-Control")).to.exist;
});

// API-087: Not rate limited
pm.test("Response is not rate limited", () => {
    pm.expect(pm.response.code).to.not.eql(429);
});

// API-088: Rate-limit header (use the provider's actual header name)
pm.test("Rate-limit header exists", () => {
    pm.expect(pm.response.headers.get("X-RateLimit-Limit")).to.exist;
});

// API-089: Health endpoint
pm.test("Health endpoint is available", () => {
    pm.response.to.have.status(200);
});

// API-090: No server error
pm.test("Response is not a 5xx error", () => {
    pm.expect(pm.response.code).to.be.below(500);
});
```

## 9. Integration and events (API-091–100)

```javascript
// API-091: Downstream service status (example response field)
pm.test("Downstream service succeeded", () => {
    pm.expect(response.downstream_status).to.eql("success");
});

// API-092: External reference ID
pm.test("External reference ID exists", () => {
    pm.expect(response.external_reference_id).to.exist;
});

// API-093: Correlation ID
pm.test("Correlation ID exists", () => {
    pm.expect(pm.response.headers.get("X-Correlation-ID")).to.exist;
});

// API-094: Transaction ID
pm.test("Transaction ID exists", () => {
    pm.expect(response.transaction_id).to.exist;
});

// API-095: Event status
pm.test("Event is published", () => {
    pm.expect(response.event_status).to.eql("published");
});

// API-096: Webhook acknowledgement
pm.test("Webhook was acknowledged", () => {
    pm.expect([200, 202, 204]).to.include(pm.response.code);
});

// API-097: Idempotency (compare with ID saved from first request)
pm.test("Repeated request returns same resource", () => {
    pm.expect(response.id).to.eql(pm.environment.get("first_response_id"));
});

// API-098: Duplicate event handling
pm.test("Duplicate event follows contract", () => {
    pm.expect([200, 202, 409]).to.include(pm.response.code);
});

// API-099: Asynchronous request acknowledgement
pm.test("Async request is accepted", () => {
    pm.expect([200, 202]).to.include(pm.response.code);
});

// API-100: Integration error handling
pm.test("Integration error follows contract", () => {
    pm.expect([400, 502, 503, 504]).to.include(pm.response.code);
});
```

## Reusable Postman patterns

```javascript
// Parse JSON response
const response = pm.response.json();

// Save a value for a later request
pm.environment.set("booking_id", response.bookingid);

// Read an environment variable
const bookingId = pm.environment.get("booking_id");

// Compare actual and expected values
pm.expect(response.name).to.eql("John");

// Validate several fields together
pm.test("Booking fields are valid", () => {
    pm.expect(response.bookingid).to.exist;
    pm.expect(response.firstname).to.be.a("string");
    pm.expect(response.totalprice).to.be.a("number");
});

// JSON Schema validation
const schema = {
    type: "object",
    required: ["bookingid", "firstname", "lastname"],
    properties: {
        bookingid: { type: "number" },
        firstname: { type: "string" },
        lastname: { type: "string" }
    }
};

pm.test("Response matches JSON schema", () => {
    pm.response.to.have.jsonSchema(schema);
});

// Debug response in Postman Console
console.log(pm.response.json());
```

## Important limitations

- A Postman response script validates the API response. It does not directly prove that a database transaction was committed.
- Database checks need database access or a separate validation service.
- Response-time assertions are not load testing.
- Webhook and asynchronous-event checks may require polling or an external event consumer.
- Security checks require dedicated test accounts, roles and controlled test data.
- Always assert the exact API contract. A permissive assertion can produce a misleading PASS.
