# Postman Useful JavaScript Snippets

Reusable patterns for Postman scripts. Place response assertions in **Scripts → Post-response**. Place setup logic in **Scripts → Pre-request**.

## 1. Parse and inspect a response

```javascript
const response = pm.response.json();

console.log("Response body:", response);
console.log("HTTP status:", pm.response.code);
console.log("Response time:", pm.response.responseTime);
```

## 2. Basic assertions

```javascript
pm.test("Request succeeded", () => {
    pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});

pm.test("Response has an ID", () => {
    pm.expect(pm.response.json().id).to.exist;
});

pm.test("Name matches expected value", () => {
    pm.expect(pm.response.json().name).to.eql("John");
});
```

## 3. Environment and collection variables

```javascript
// Set environment variable
pm.environment.set("booking_id", response.bookingid);

// Read environment variable
const bookingId = pm.environment.get("booking_id");

// Remove environment variable
pm.environment.unset("booking_id");

// Set collection variable
pm.collectionVariables.set("run_id", "RUN-001");

// Read collection variable
const runId = pm.collectionVariables.get("run_id");

// Set global variable
pm.globals.set("shared_value", "example");

// Read global variable
const sharedValue = pm.globals.get("shared_value");
```

Use the narrowest variable scope that fits the purpose. Avoid storing secrets in shared or exported collections.

## 4. Generate dynamic test data (Pre-request Script)

```javascript
pm.variables.set("random_email", `qa_${Date.now()}@example.com`);
pm.variables.set("random_name", `User_${Math.floor(Math.random() * 100000)}`);
pm.variables.set("today", new Date().toISOString().slice(0, 10));
```

Example request body:

```json
{
  "firstname": "{{random_name}}",
  "email": "{{random_email}}"
}
```

## 5. Save a token from an authentication response

```javascript
const response = pm.response.json();

pm.environment.set("access_token", response.access_token);
```

Use it in a later request header:

```text
Authorization: Bearer {{access_token}}
```

## 6. Validate headers

```javascript
pm.test("Content-Type is JSON", () => {
    pm.expect(pm.response.headers.get("Content-Type"))
        .to.include("application/json");
});

pm.test("Correlation ID exists", () => {
    pm.expect(pm.response.headers.get("X-Correlation-ID")).to.exist;
});
```

## 7. Validate arrays

```javascript
const response = pm.response.json();

pm.test("Response is an array", () => {
    pm.expect(response).to.be.an("array");
});

pm.test("Every item has an ID", () => {
    pm.expect(response.every(item => item.id !== undefined)).to.be.true;
});

pm.test("IDs are unique", () => {
    const ids = response.map(item => item.id);
    pm.expect(new Set(ids).size).to.eql(ids.length);
});
```

## 8. Validate nested fields safely

```javascript
const response = pm.response.json();

pm.test("Customer email exists", () => {
    pm.expect(response).to.have.nested.property("customer.email");
});
```

## 9. JSON Schema validation

```javascript
const schema = {
    type: "object",
    required: ["id", "name"],
    properties: {
        id: { type: "integer" },
        name: { type: "string" }
    },
    additionalProperties: true
};

pm.test("Response matches JSON schema", () => {
    pm.response.to.have.jsonSchema(schema);
});
```

## 10. Compare submitted and returned values

Set the expected value in a Pre-request Script or before sending the request:

```javascript
pm.environment.set("expected_name", "John");
```

Then validate the response:

```javascript
pm.test("Returned name matches submitted name", () => {
    pm.expect(pm.response.json().name)
        .to.eql(pm.environment.get("expected_name"));
});
```

## 11. Validate date format and real date

```javascript
function isValidDateYYYYMMDD(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

pm.test("Date is a real YYYY-MM-DD date", () => {
    pm.expect(isValidDateYYYYMMDD(response.date)).to.be.true;
});
```

## 12. Validate error response

Adapt field names and error format to the API contract:

```javascript
pm.test("Validation error is returned", () => {
    pm.response.to.have.status(400);

    const body = pm.response.json();
    pm.expect(body).to.have.property("message");
    pm.expect(body.message).to.be.a("string").and.not.empty;
});
```

## 13. Conditional assertions by status

```javascript
if (pm.response.code === 200) {
    pm.test("Successful response has data", () => {
        pm.expect(pm.response.json().data).to.exist;
    });
} else {
    pm.test("Error response has an error message", () => {
        pm.expect(pm.response.json().message).to.be.a("string");
    });
}
```

## 14. Response-time and response-size checks

```javascript
pm.test("Response time under 1500 ms", () => {
    pm.expect(pm.response.responseTime).to.be.below(1500);
});

pm.test("Response size under 500 KB", () => {
    pm.expect(pm.response.responseSize).to.be.below(500 * 1024);
});
```

These are individual response assertions, not load tests.

## 15. Basic idempotency check pattern

Save the first response ID after the first request:

```javascript
pm.environment.set("first_resource_id", pm.response.json().id);
```

After repeating the request with the same idempotency key:

```javascript
pm.test("Repeated request did not create a duplicate", () => {
    pm.expect(pm.response.json().id)
        .to.eql(pm.environment.get("first_resource_id"));
});
```

This pattern assumes the API supports idempotency keys and defines this behavior.

## 16. Run a request after the current request

```javascript
pm.execution.setNextRequest("Get Created Booking");
```

Stop the collection run:

```javascript
pm.execution.setNextRequest(null);
```

Use request names exactly as they appear in the collection. Avoid unnecessary request chaining when a straightforward collection sequence is clearer.

## 17. Useful debugging

```javascript
console.log("Request URL:", pm.request.url.toString());
console.log("Request method:", pm.request.method);
console.log("Response code:", pm.response.code);
console.log("Response headers:", pm.response.headers.toObject());
console.log("Response text:", pm.response.text());
```

Open **View → Show Postman Console** to inspect logs.

## 18. Pre-request timestamp and correlation ID

```javascript
pm.variables.set("request_timestamp", new Date().toISOString());
pm.variables.set(
    "correlation_id",
    `qa-${Date.now()}-${Math.floor(Math.random() * 10000)}`
);
```

Use only if the API accepts or requires these values.

## 19. Validate that a response field is one of several values

```javascript
pm.test("Status is supported", () => {
    pm.expect(["NEW", "PROCESSING", "COMPLETED", "FAILED"])
        .to.include(pm.response.json().status);
});
```

## 20. Cleanup pattern

Save the created ID after a successful POST, then use it in a DELETE request:

```javascript
// After POST
pm.environment.set("resource_id", pm.response.json().id);
```

Use this in the DELETE request URL:

```text
{{base_url}}/resources/{{resource_id}}
```

Validate the deletion response according to the API contract.

---

## Good practices

- Keep test data separate from scripts where practical.
- Use environment variables for environment-specific values.
- Do not hardcode passwords, API keys or tokens.
- Keep assertions specific and meaningful.
- Use unique data to avoid collisions between runs.
- Clean up test-created resources where possible.
- Do not treat a broad list of acceptable status codes as proof of correct behavior.
