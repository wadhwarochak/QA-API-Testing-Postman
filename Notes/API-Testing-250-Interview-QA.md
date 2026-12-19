# 250 API Testing Interview Questions with Answers

**Project context:** QA-API-Testing-Postman (Postman, JavaScript, Newman, GitHub Actions, HTML/JUnit/JSON reporting and Python SMTP email delivery).

Answers are concise interview-ready starting points. Expand them with a practical example when answering verbally. Distinguish features already implemented in the project from proposed enhancements.

## How to use this guide
- Learn the concept and explain it in your own words.
- Add a short example from your project where you have implemented it.
- If a feature is not implemented, describe it as a proposed enhancement rather than claiming project experience.
- Always align expected status codes and behavior with the API contract.

## API Testing Fundamentals (1–25)

### 1. What is an API?

An API (Application Programming Interface) is a defined way for software components to communicate. It exposes operations and data through agreed requests, responses and rules.

### 2. What is API testing, and why is it important?

API testing verifies an API's functionality, data, protocol behavior, security and reliability. It finds integration and business-logic defects earlier than UI-only testing.

### 3. What is the difference between API testing and UI testing?

API testing validates service endpoints directly, usually at the HTTP/request-response layer. UI testing validates the user interface and user workflows; API tests are generally faster and less affected by visual changes.

### 4. What is the difference between REST and SOAP APIs?

REST is an architectural style commonly implemented over HTTP with resources and representations such as JSON. SOAP is a protocol with a formal XML message envelope and standards for operations, faults and extensions.

### 5. What is REST architecture?

REST is an architectural style based on constraints such as client-server separation, statelessness, cacheability, a uniform interface and layered systems. REST APIs commonly expose resources through URLs and HTTP methods.

### 6. What are the key principles of REST?

The main constraints are client-server, statelessness, cacheability, uniform interface, layered system and optional code-on-demand. A RESTful design applies these consistently.

### 7. What is a RESTful API?

A RESTful API follows REST constraints and models information as resources identified by URLs. It uses HTTP semantics consistently for operations on those resources.

### 8. What is an API endpoint?

An endpoint is a network address, usually a URL path combined with an HTTP method, through which a client accesses an API operation. Example: GET /api/customers/101.

### 9. What is a resource in REST API?

A resource is a business entity or representation exposed by an API, such as a customer, order or booking. It is commonly identified by a URI.

### 10. What is the difference between a request and a response?

A request is sent by the client and includes items such as method, URL, headers and optional body. The response is returned by the server and includes a status code, headers and optional body.

### 11. What are HTTP methods?

HTTP methods indicate the intended action on a resource. Common methods are GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS.

### 12. Explain GET, POST, PUT, PATCH and DELETE.

GET retrieves data; POST usually creates a resource or triggers an operation; PUT replaces a resource; PATCH partially updates it; DELETE requests removal. Actual behavior must follow the API contract.

### 13. What is the difference between PUT and PATCH?

PUT generally replaces the target resource representation, while PATCH applies a partial modification. A PATCH request should not unintentionally change fields it was not meant to update.

### 14. What is idempotency in API testing?

An operation is idempotent when repeating the same request has the same intended effect as making it once. For example, repeating a properly designed PUT should not create additional resources.

### 15. Which HTTP methods are considered idempotent?

GET, HEAD, OPTIONS, PUT and DELETE are defined as idempotent by HTTP semantics. POST is not generally idempotent; PATCH depends on the operation and implementation.

### 16. What is the difference between synchronous and asynchronous APIs?

A synchronous API returns the operation result in the request-response cycle. An asynchronous API may acknowledge acceptance, often with 202, and provide a job or resource identifier to check later.

### 17. What is the difference between REST API and GraphQL?

REST commonly exposes multiple resource endpoints with server-defined response shapes. GraphQL commonly exposes one endpoint where clients request specific fields through a query language and schema.

### 18. What is an API contract?

An API contract documents expected endpoints, methods, parameters, headers, schemas, status codes, authentication and business rules. It provides the basis for implementation and testing.

### 19. What is API contract testing?

Contract testing verifies that a provider and its consumers agree on request and response expectations. It can catch breaking schema or behavior changes before full end-to-end integration.

### 20. What is the difference between functional and non-functional API testing?

Functional testing checks what the API does, such as creating an order correctly. Non-functional testing checks qualities such as performance, security, reliability and scalability.

### 21. What is positive API testing?

Positive testing sends valid inputs and verifies the expected successful behavior, response data and resulting state. Example: create a booking with all valid mandatory fields.

### 22. What is negative API testing?

Negative testing sends invalid, missing, unauthorized or out-of-range inputs and verifies safe, contract-compliant error handling. It should also check that invalid requests do not corrupt data.

### 23. What is boundary value analysis in API testing?

Boundary value analysis tests values at and around limits, such as minimum, maximum, just below minimum and just above maximum. It is effective for lengths, quantities, dates and pagination limits.

### 24. What is equivalence partitioning?

Equivalence partitioning divides input values into groups expected to behave similarly, then selects representative values from each group. For an age field, valid and invalid ranges may be separate partitions.

### 25. What are the major challenges in API testing?

Common challenges include test-data setup, authentication, environment dependencies, asynchronous processing, unstable downstream services, schema changes, data cleanup and validating persisted state.

## HTTP Methods, Status Codes & Headers (26–50)

### 26. What is the difference between HTTP and HTTPS?

HTTP transfers application data without transport encryption by itself. HTTPS is HTTP protected by TLS, which provides encryption and server authentication and helps protect message integrity.

### 27. Explain the structure of an HTTP request.

An HTTP request contains a method and target URI, protocol metadata, headers and optionally a body. In HTTP/1.1 it also has a start line and header section; newer versions encode these differently.

### 28. What are HTTP request headers?

Request headers provide metadata and preferences, such as Content-Type, Accept, Authorization and correlation identifiers. They help the server interpret and process the request.

### 29. What are HTTP response headers?

Response headers provide metadata about the response, such as content type, caching, location, cookies and server behavior. Tests should verify required headers and values from the contract.

### 30. What is the purpose of the Content-Type header?

Content-Type describes the media type of the message body, such as application/json. It tells the receiver how to interpret the body.

### 31. What is the purpose of the Accept header?

Accept tells the server which response media types the client can process. The server may use it for content negotiation.

### 32. What is the Authorization header?

Authorization carries credentials or an access token used to authenticate a request, for example Bearer token credentials. Secrets should never be committed to source control.

### 33. What is the difference between 200 and 201?

200 means the request succeeded. 201 means a resource was created; the response may include a Location header identifying it.

### 34. What is the difference between 200 and 204?

200 indicates success and may include a response body. 204 indicates success with no response content.

### 35. What does HTTP status code 202 indicate?

202 Accepted means the request was accepted for processing, but processing may not be complete. The API should provide a way to track completion if required.

### 36. What does HTTP status code 400 indicate?

400 Bad Request indicates the server cannot or will not process the request because it is considered invalid, such as malformed syntax or invalid parameters.

### 37. What is the difference between 401 and 403?

401 indicates valid authentication credentials are missing or invalid. 403 means the server understood the request but refuses authorization for that action.

### 38. What does HTTP status code 404 indicate?

404 Not Found means the requested resource or route was not found. Verify whether the API intentionally uses 404 for inaccessible resources as part of its security policy.

### 39. What does HTTP status code 405 indicate?

405 Method Not Allowed means the resource does not support the HTTP method used. The response should generally identify allowed methods through an Allow header.

### 40. What does HTTP status code 409 indicate?

409 Conflict means the request conflicts with the current resource state, such as a duplicate unique value or an invalid state transition.

### 41. What does HTTP status code 415 indicate?

415 Unsupported Media Type means the server refuses the request because its body format is unsupported, often due to Content-Type.

### 42. What does HTTP status code 422 indicate?

422 Unprocessable Content indicates the request content type and syntax are understood, but the content fails semantic validation.

### 43. What does HTTP status code 429 indicate?

429 Too Many Requests means the client has exceeded a rate limit. The response may include Retry-After or rate-limit metadata.

### 44. What is the difference between 500, 502, 503 and 504?

500 is an internal server error; 502 means a gateway received an invalid upstream response; 503 means the service is temporarily unavailable; 504 means a gateway timed out waiting for an upstream service.

### 45. Can an API return HTTP 200 with an error message in the response body?

Technically yes, but it can be poor HTTP design if the operation failed. Validate both the status and body against the API contract; do not assume 200 means business success.

### 46. Can a POST request return HTTP 200 instead of 201?

Yes. HTTP semantics allow a successful POST to return 200 when the result is represented in the response, while 201 is appropriate when a resource is created. Follow the documented contract.

### 47. What is the Location response header?

Location identifies a resource or redirect target. After creation, it may contain the URI of the newly created resource.

### 48. What is the Cache-Control header?

Cache-Control defines caching directives for clients and intermediary caches, such as no-store, no-cache or max-age. Tests should verify directives required for sensitive or cacheable responses.

### 49. What is an ETag?

An ETag is a validator for a resource representation. It can support cache validation and conditional requests such as If-Match to prevent lost updates.

### 50. How would you validate HTTP response headers in Postman?

Use pm.response.headers.get('Header-Name') and assert presence or expected value with pm.expect inside pm.test. For example, verify Content-Type includes application/json.

## Postman Fundamentals (51–75)

### 51. What is Postman?

Postman is a platform for designing, sending, testing, documenting and collaborating on API requests. It supports collections, environments, scripts, runners and integrations.

### 52. What are the major features of Postman?

Key features include request building, collections, environments, authentication helpers, pre-request and post-response scripts, collection runs, mock servers, documentation and monitors.

### 53. What is a Postman collection?

A collection groups related API requests and can contain folders, variables, scripts and authorization settings. It helps organize and execute a test workflow.

### 54. What is a Postman environment?

An environment stores variables for a particular context, such as QA, staging or production. Switching environments lets the same requests run against different base URLs and credentials.

### 55. What is the difference between global, collection and environment variables?

Global variables are broadly available; collection variables are scoped to a collection; environment variables belong to the selected environment. Prefer the narrowest scope that fits the need.

### 56. What is the purpose of the Authorization tab?

It configures authentication for a request or collection, such as Basic Auth, Bearer Token or OAuth 2.0. Postman can generate the appropriate authorization header.

### 57. What is the difference between Authorization and Headers?

Authorization is a dedicated interface for configuring credentials. Headers is where request metadata is entered; authentication settings commonly result in an Authorization header being sent.

### 58. What is the purpose of the Params tab?

Params is used to define URL query parameters as key-value pairs. Postman encodes them into the request URL.

### 59. What is the difference between path parameters and query parameters?

Path parameters identify a resource, such as /customers/101. Query parameters modify a request, such as ?status=active&page=2.

### 60. What are the different body formats supported by Postman?

Postman supports formats such as raw text/JSON/XML, form-data, URL-encoded form data and binary file bodies. Choose the format required by the API.

### 61. What is the difference between raw JSON and form-data?

Raw JSON sends a JSON document, usually with application/json. Form-data sends multipart fields and is commonly used for file uploads and mixed field/file content.

### 62. What is the purpose of the Pre-request Script?

A pre-request script runs before the request is sent. It can generate test data, calculate signatures, set variables or prepare authentication values.

### 63. What is the purpose of the Post-response Script?

A post-response script runs after the response arrives. It is used to assert status, headers, response schema, values and to save response data for later requests.

### 64. How do you execute an entire collection?

Use the collection's Run action or Collection Runner, select the environment and data file if needed, configure iterations and delays, then start the run.

### 65. What is the Collection Runner?

The Collection Runner executes requests in a collection or folder in sequence and reports results. It supports iterations, environment selection and data files.

### 66. What is the difference between Postman Runner and Newman?

Collection Runner executes within the Postman app. Newman is a command-line collection runner, useful for scripts, terminals and CI/CD pipelines.

### 67. How do you save a response value into an environment variable?

Parse the response and call pm.environment.set('variableName', value). For example, save a newly created booking ID for a later GET request.

### 68. How do you retrieve an environment variable in Postman?

Use pm.environment.get('variableName') in a script, or use {{variableName}} in request URLs, headers and bodies when the environment is selected.

### 69. How do you pass data from one API request to another?

Save a value from the first response into an environment or collection variable, then reference it in the next request using {{variableName}} or pm.environment.get().

### 70. How do you generate dynamic test data in Postman?

Use JavaScript in a pre-request script, such as Date.now(), Math.random() or a generated UUID. Ensure the data is unique and valid for the API.

### 71. How do you generate a random email address?

For example: pm.variables.set('email', `qa_${Date.now()}@example.com`). Use a reserved test domain and ensure the target system accepts it.

### 72. How do you debug Postman scripts?

Use console.log(), inspect assertion failures and open the Postman Console to review logs, requests and responses. Keep sensitive values out of logs.

### 73. What is the Postman Console?

The Postman Console displays request details, response details and script logs. It is useful for diagnosing variables, headers, network errors and script behavior.

### 74. How do you execute requests in a particular sequence?

Arrange requests in collection order or use pm.execution.setNextRequest() to direct the collection runner to another request. Prefer clear collection structure where possible.

### 75. How do you stop a collection execution conditionally?

Call pm.execution.setNextRequest(null) from a script to stop the collection run. Use this carefully because it prevents later requests from running.

## JavaScript for Postman (76–100)

### 76. Why is JavaScript used in Postman?

Postman uses JavaScript for pre-request and post-response scripts. It enables dynamic data generation, variable handling and automated assertions.

### 77. What is the difference between var, let and const?

var is function-scoped and can be redeclared; let is block-scoped and can be reassigned; const is block-scoped and cannot be reassigned. Prefer const by default and let when reassignment is needed.

### 78. What is the difference between == and ===?

== performs type coercion before comparison, while === compares value and type without coercion. Use strict equality in tests to avoid unexpected matches.

### 79. What are JavaScript data types?

Primitive types include string, number, bigint, boolean, undefined, symbol and null. Objects include arrays, functions and ordinary objects.

### 80. What is an array in JavaScript?

An array is an ordered collection of values accessed by numeric index. It provides methods such as map(), filter(), find() and forEach().

### 81. What is an object in JavaScript?

An object stores properties as key-value pairs. API JSON objects are commonly represented as JavaScript objects after parsing.

### 82. What is the difference between an array and an object?

An array is an ordered indexed collection, while an object is a collection of named properties. An API may return either depending on its schema.

### 83. What is JSON?

JSON (JavaScript Object Notation) is a text-based data interchange format using objects, arrays, strings, numbers, booleans and null. It is language-independent despite its name.

### 84. What is the difference between JSON and a JavaScript object?

JSON is a text format with strict syntax, while a JavaScript object is an in-memory language value. JSON.parse() converts JSON text into a JavaScript value.

### 85. How do you parse a JSON response in Postman?

Use const data = pm.response.json(). Postman parses the response body and returns the corresponding JavaScript object or array.

### 86. What is the purpose of pm.response.json()?

It parses the response body as JSON and returns a JavaScript value that scripts can inspect and assert.

### 87. What is the purpose of pm.test()?

pm.test() defines a named test block. Assertions inside it determine whether that test passes or fails in Postman reports.

### 88. What is the purpose of pm.expect()?

pm.expect() is the Chai assertion interface used in Postman to compare actual and expected values, types, properties and conditions.

### 89. What is the difference between to.eql() and to.equal()?

to.equal() checks strict equality for primitives and object identity for objects. to.eql() performs deep equality comparison of object/array contents.

### 90. How do you validate that a response field exists?

Use pm.expect(response).to.have.property('id') or pm.expect(response.id).to.exist inside a pm.test block.

### 91. How do you validate that a field is not null?

Use pm.expect(response.field).to.not.be.null. If it must also exist and be non-empty, assert those conditions separately.

### 92. How do you validate the data type of a response field?

Use assertions such as pm.expect(response.id).to.be.a('number') or pm.expect(response.name).to.be.a('string').

### 93. How do you validate a nested JSON property?

Use pm.expect(response).to.have.nested.property('customer.email'), or access response.customer.email after checking the parent objects exist.

### 94. How do you validate whether an array is empty?

Use pm.expect(array).to.be.an('array').that.is.empty. To assert it is not empty, use .that.is.not.empty.

### 95. How do you validate whether an array contains a particular value?

Use pm.expect(array).to.include(expectedValue). For objects, use some() or find() to check a property.

### 96. How do you validate a date format using regular expressions?

Use a pattern such as /^\d{4}-\d{2}-\d{2}$/ for the textual shape. Also parse and round-trip the date because regex alone does not detect impossible dates.

### 97. How do you compare two dates in JavaScript?

Parse both dates into Date objects and compare getTime() values. Use a consistent timezone, such as UTC, to avoid local-time ambiguity.

### 98. How do you loop through an array of API response records?

Use forEach() for side effects or for...of for readable iteration. Assert each record's required properties and values.

### 99. What is the difference between map(), filter() and forEach()?

map() transforms each item and returns a new array; filter() returns items meeting a condition; forEach() iterates for side effects and returns undefined.

### 100. How would you write a reusable JavaScript function for API response validation?

Create a function that accepts the response data and expected rules, then performs common checks. Keep it small, deterministic and reusable across requests or collection-level scripts.

## API Response & Data Validation (101–125)

### 101. What validations should be performed on an API response?

Validate status, headers, content type, response time, schema, required fields, data types, business rules and relationships between fields. For write operations, also verify resulting state where possible.

### 102. How do you validate response status codes?

Use pm.response.to.have.status(expectedCode) or assert pm.response.code. Choose the expected code from the API contract.

### 103. How do you validate response time?

Use pm.expect(pm.response.responseTime).to.be.below(threshold). Treat this as a single-request check, not a load test.

### 104. How do you validate response size?

Use pm.response.responseSize and compare it with an agreed limit. Confirm whether the metric includes the body or other response data in the tool's definition.

### 105. How do you validate JSON response structure?

Parse the JSON and assert the root type, required properties, nested structures and array item shapes. JSON Schema can make these checks systematic.

### 106. What is JSON Schema validation?

JSON Schema describes expected JSON structure, types, required fields, constraints and nested properties. A validator checks whether an actual payload conforms to that schema.

### 107. Why is schema validation important?

It detects breaking changes, missing fields, wrong types and structural inconsistencies. It complements business-value assertions rather than replacing them.

### 108. How do you validate mandatory response fields?

Assert each required property exists and has a valid value and type. For example, verify id exists and is a number.

### 109. How do you validate optional fields?

Check that optional fields may be absent when permitted, but if present they satisfy the documented type and constraints.

### 110. How do you validate null and empty values?

Test null, missing and empty string separately because they are not equivalent. Compare each result with the field's schema and business rules.

### 111. How do you validate string length?

Assert value.length is within the documented minimum and maximum. Include boundary tests at the limits and just outside them.

### 112. How do you validate numeric ranges?

Use assertions such as within(min, max), and test min, max, below-min and above-max values. Consider decimals, precision and inclusive/exclusive boundaries.

### 113. How do you validate Boolean fields?

Assert the value is a Boolean with .to.be.a('boolean'), not the strings 'true' or 'false'.

### 114. How do you validate allowed enum values?

Assert the value belongs to an explicit allow-list using include(). Also test unsupported values on input endpoints.

### 115. How do you validate date formats?

Check the required textual format and verify the date is real by parsing and comparing a normalized representation. Clarify timezone and date-only semantics.

### 116. How do you validate that an end date is greater than a start date?

Parse both dates consistently and assert end.getTime() is greater than start.getTime(). Also test equal and reversed dates if the business rule disallows them.

### 117. How do you validate decimal precision in financial values?

Check the numeric value against the permitted scale and rounding rules. Prefer decimal-safe representations or integer minor units when validating financial calculations.

### 118. How do you validate special characters?

Test allowed and disallowed character sets, Unicode, escaping and encoding. Verify inputs are safely handled and do not cause injection or data corruption.

### 119. How do you validate that duplicate records are not returned?

Extract the unique business key from each record and compare the array length with the size of a Set of those keys.

### 120. How do you validate that all records match a filter condition?

Use every() to assert that each returned record satisfies the filter. Include records that should not match to verify filtering is meaningful.

### 121. How do you validate that records are sorted correctly?

Extract the sort key, create a sorted copy and compare it with the returned order. Include duplicate sort keys and tie-breaker rules.

### 122. How do you validate pagination?

Check page metadata, page size, total count, first/last page behavior and records across consecutive pages. Verify no duplicates or gaps across pages.

### 123. How do you validate the total record count?

Compare the API's total count with an independent expected count or known test dataset. Clarify whether total means all matches or only current-page records.

### 124. How do you validate that the API returns all expected records?

Use a controlled dataset, retrieve all pages and compare identifiers or business keys with the expected set. Account for concurrent data changes and filters.

### 125. What is the difference between API response validation and database validation?

Response validation checks what the API returns. Database validation checks persisted state directly, including constraints, relationships and transaction outcomes; it requires authorized database access.

## CRUD, Negative & Boundary Testing (126–150)

### 126. How would you test a POST API?

Test valid creation, mandatory and optional fields, invalid types, duplicates, boundary values and authorization. Verify status, response schema, generated ID and subsequent retrieval.

### 127. How would you test a GET API?

Test valid and invalid IDs, filters, sorting, pagination, empty results, authorization and response schema. Confirm returned data matches the expected source or fixture.

### 128. How would you test a PUT API?

Verify full replacement behavior, required fields, updated values, omitted-field behavior, invalid inputs and authorization. Retrieve the resource afterward to confirm persisted state.

### 129. How would you test a PATCH API?

Verify only requested fields change, other fields remain unchanged, invalid patch documents are rejected and repeated operations behave as specified. Confirm the final resource state.

### 130. How would you test a DELETE API?

Test deletion of an existing and non-existing resource, permissions, repeated delete behavior and response codes. Attempt retrieval afterward to verify the documented deletion semantics.

### 131. How would you validate that a newly created record exists?

Capture the returned ID, call the corresponding GET endpoint and compare the returned fields with the submitted data. Use database verification if direct persistence evidence is required.

### 132. How would you verify that an update has persisted?

Send the update, then retrieve the resource in a separate request and verify changed values. This is a read-after-write API check; direct DB validation is a separate layer.

### 133. How would you verify that an unchanged field remains unchanged after PATCH?

Capture the original value, PATCH a different field, then GET the resource and compare the untouched field with its original value.

### 134. How would you test duplicate record creation?

Submit the same unique business key twice and verify the second request follows the contract, such as conflict or idempotent return. Confirm no duplicate record was created.

### 135. How would you test deletion of a non-existent record?

Send DELETE with an unknown ID and verify the documented response, such as 404 or an idempotent success. Confirm no unrelated data changes.

### 136. What happens when a mandatory field is missing?

The API should reject the request with a clear client error and useful field-level details, according to its contract. It should not create partial or corrupt data.

### 137. How would you test null values?

For each nullable field, test explicit null, omitted property and valid value separately. Assert behavior against the schema and business rule.

### 138. How would you test empty strings?

Send empty and whitespace-only strings to text fields. Verify trimming, rejection or acceptance follows the documented validation rules.

### 139. How would you test invalid data types?

Send strings where numbers are expected, numbers where booleans are expected, arrays where objects are expected and vice versa. Verify clear validation errors and no side effects.

### 140. How would you test negative numeric values?

Test negative values for fields that should be non-negative, as well as valid negative values where meaningful, such as account adjustments. Verify business rules rather than assuming all negatives are invalid.

### 141. How would you test maximum field length?

Test exactly the maximum, one character above it and a substantially oversized value. Check both response and persistence behavior.

### 142. How would you test minimum field length?

Test just below minimum, exactly minimum and above minimum. Include empty and whitespace-only values if relevant.

### 143. How would you test extremely large request payloads?

Test around documented size limits in a controlled environment. Verify rejection or accepted processing, response time, resource use and absence of partial writes.

### 144. How would you test malformed JSON?

Send invalid JSON syntax and verify a clear 4xx response such as 400. Confirm the server does not return an internal error or process partial content.

### 145. How would you test invalid date formats?

Try malformed strings, impossible dates, wrong separators and timezone variations. Verify consistent validation and error details.

### 146. How would you test invalid date ranges?

Test end before start, equal dates and ranges beyond permitted duration. Confirm rules are enforced consistently.

### 147. How would you test invalid resource IDs?

Test malformed IDs, wrong types, negative IDs, unknown IDs and IDs belonging to another user. Verify validation and authorization behavior.

### 148. How would you test unsupported HTTP methods?

Send methods not supported by the endpoint and verify 405 where appropriate, including the Allow header if supplied. Ensure unsupported methods do not change state.

### 149. What is the difference between boundary testing and negative testing?

Boundary testing focuses on values at the edges of valid ranges. Negative testing focuses on invalid or disallowed inputs; boundary tests often include both valid and invalid edge values.

### 150. How would you design a reusable negative testing framework?

Keep test cases and input datasets separate from reusable request helpers. Parameterize invalid inputs, assert contract-specific error codes and messages, and verify no unintended state changes.

## Authentication, Authorization & API Security (151–175)

### 151. What is API authentication?

Authentication verifies the identity of a client or user, often through credentials, tokens or certificates. It answers who is making the request.

### 152. What is API authorization?

Authorization determines whether an authenticated identity is allowed to perform a particular action on a resource. It answers what the identity may do.

### 153. What is the difference between authentication and authorization?

Authentication establishes identity; authorization evaluates permissions. A user can be authenticated but still forbidden from accessing a resource.

### 154. What is Basic Authentication?

Basic Auth sends a username and password encoded with Base64 in an Authorization header. Base64 is not encryption, so it must be used over HTTPS and credentials must be protected.

### 155. What is Bearer Token Authentication?

A bearer token is a credential presented by whoever possesses it, commonly in Authorization: Bearer. It must be protected because possession generally grants its associated access.

### 156. What is OAuth 2.0?

OAuth 2.0 is an authorization framework that lets a client obtain limited access to resources through tokens and defined flows. It is not, by itself, an authentication protocol.

### 157. What is JWT?

A JSON Web Token is a compact token format that can carry claims and be digitally signed or encrypted. Common API access tokens are signed JWTs.

### 158. What are the three parts of a JWT?

A typical compact signed JWT has header, payload and signature, separated by dots. The header and payload are Base64URL-encoded, not secret by default.

### 159. What is the difference between an access token and a refresh token?

An access token is presented to access protected resources and is usually short-lived. A refresh token is used with the authorization server to obtain new access tokens and requires stronger protection.

### 160. How do you test an API with a valid token?

Obtain a token through the approved authentication flow, send it in the Authorization header and verify the permitted operation succeeds. Avoid logging or committing the token.

### 161. How do you test an API without a token?

Omit the Authorization header and verify the endpoint rejects access with the contract's authentication error, commonly 401. Confirm no protected data is returned.

### 162. How do you test an API with an invalid token?

Send a malformed, altered or incorrectly signed token and verify it is rejected. Ensure the error does not disclose sensitive token-validation details.

### 163. How do you test an expired token?

Use a controlled expired token or short-lived test token and verify protected access is denied. Also test the supported refresh flow if applicable.

### 164. How do you test role-based access control?

Create test users with different roles and execute the same operations for each. Verify allowed actions succeed and disallowed actions are rejected.

### 165. How do you test whether a user can access another user's record?

Create resources under two test identities, then attempt cross-user reads, updates and deletes. Verify object-level authorization prevents unauthorized access.

### 166. What is object-level authorization?

Object-level authorization checks whether the caller may perform an action on a specific resource instance, not merely whether they can call the endpoint.

### 167. What is Broken Object Level Authorization (BOLA)?

BOLA occurs when an API fails to enforce access permissions for individual objects, allowing a user to access another user's data by changing an identifier. It is a major API security risk.

### 168. What is SQL injection?

SQL injection occurs when untrusted input is interpreted as part of a SQL command. Prevent it with parameterized queries, safe data access patterns and input handling.

### 169. How would you test an API for SQL injection risks?

In an authorized test environment, use safe test payloads in relevant input fields and verify they are treated as data, not executable SQL. Review error leakage and database effects; coordinate with security specialists for deeper testing.

### 170. What is cross-site scripting (XSS)?

XSS is injection of untrusted script content into a browser-executed context. APIs can contribute if they store or return unsafe content later rendered by clients.

### 171. What is rate limiting?

Rate limiting controls how many requests a client can make in a period. It protects service capacity and reduces abuse.

### 172. How would you test rate limiting?

Send requests at controlled rates in a test environment, identify the threshold and verify excess calls receive the documented response, often 429. Check reset behavior and Retry-After if provided.

### 173. How do you ensure sensitive information is not exposed in API responses?

Check response schemas and logs for passwords, tokens, secrets and unnecessary personal data. Verify masking, access controls and safe error messages.

### 174. How should API credentials be managed in Postman and GitHub Actions?

Use protected environment variables or GitHub Actions secrets, avoid committing exported secrets and rotate credentials when exposed. Limit secret access to trusted workflows and users.

### 175. What is the OWASP API Security Top 10?

It is an OWASP awareness list of major API security risks, including broken object-level authorization, broken authentication, unrestricted resource consumption and security misconfiguration. Use the current published edition when preparing a formal assessment.

## Newman, Reporting & CI/CD (176–200)

### 176. What is Newman?

Newman is the command-line collection runner for Postman. It runs exported collections and environments and can be integrated into scripts and CI pipelines.

### 177. Why do we use Newman?

Newman enables repeatable command-line execution without manually opening Postman. It is useful for scheduled runs and automated CI/CD validation.

### 178. How do you install Newman?

Install Node.js/npm, then install Newman with npm install -g newman or add it as a project dependency with npm install --save-dev newman.

### 179. How do you execute a Postman collection using Newman?

Run newman run path/to/collection.json. Add options for environment, reporters, iterations and other execution settings as needed.

### 180. How do you execute a collection with an environment file?

Use newman run collection.json -e environment.json. Ensure secrets are not exported into a publicly committed environment file.

### 181. How do you generate an HTML report using Newman?

Install a compatible HTML reporter, then run Newman with the reporter option and an export path. For example, use --reporters cli,htmlextra and configure its export file.

### 182. What is the purpose of the HTML Extra reporter?

It creates a detailed HTML execution report with request, assertion and run information. It is useful for human review and sharing test evidence.

### 183. What is JUnit XML reporting?

JUnit XML is a widely supported XML test-result format used by CI systems to display test suites, cases, failures and errors. Many tools can consume it even when tests are not written in Java.

### 184. Is JUnit XML related to the Java JUnit testing framework?

The format is commonly associated with JUnit, but producing JUnit XML does not mean the tests use Java or the JUnit framework. Newman can generate this format for CI reporting.

### 185. Why did we generate JUnit XML in our project?

We generated it so CI systems and compatible reporting tools can consume structured test results. It complements the HTML report intended for people.

### 186. What is the difference between JSON, HTML and JUnit XML reports?

JSON is structured data suited to programmatic processing; HTML is a readable report for people; JUnit XML is a standardized test-result format commonly consumed by CI tools.

### 187. How do you generate a Newman JSON report?

Install or use the JSON reporter and run Newman with --reporters cli,json and the reporter export option. The resulting JSON can feed custom summaries.

### 188. How do you interpret passed and failed assertions?

A passed assertion means the scripted expectation evaluated successfully. A failed assertion means the actual result did not meet that expectation; review the request, contract and failure detail before classifying it as an API defect.

### 189. What is the difference between a failed assertion and a failed request?

A request can complete with an HTTP response but fail one or more assertions. A failed request may indicate a transport, DNS, timeout or other execution error; reporting tools may count these separately.

### 190. Can a request pass while the API behavior is still questionable?

Yes. A weak or permissive assertion can pass an undesirable response, such as accepting either 400 or 500. Assertions must be precise and aligned to the contract.

### 191. What is GitHub Actions?

GitHub Actions is GitHub's automation platform for running workflows in response to events, schedules or manual triggers. It can build, test and deploy software.

### 192. What is a GitHub Actions workflow?

A workflow is an automated process defined in a YAML file under .github/workflows. It contains triggers, jobs and steps.

### 193. What is a workflow YAML file?

It is a YAML configuration that defines when a workflow runs and what jobs and steps it executes. Indentation and valid syntax are important.

### 194. What are jobs and steps in GitHub Actions?

A job is a group of steps executed on a runner. Steps are individual actions or shell commands, and jobs can have dependencies.

### 195. What are GitHub Actions runners?

Runners are machines or hosted environments that execute workflow jobs. GitHub-hosted runners are managed by GitHub; self-hosted runners are managed by the organization.

### 196. How do you trigger API tests automatically after a code push?

Configure the workflow's on.push trigger for the desired branches, check out the repository, install Node dependencies and run the Newman command.

### 197. How do you configure GitHub repository secrets?

Open repository Settings, then Secrets and variables → Actions, and add secrets. Reference them in workflow steps through the secrets context; never print them.

### 198. Why should API passwords not be hardcoded in workflow files?

Workflow files are version-controlled and may be visible to collaborators or the public. Hardcoded credentials can leak and are difficult to rotate safely.

### 199. How do you upload test reports as GitHub Actions artifacts?

Use actions/upload-artifact with a name and path to the generated report files. This makes them downloadable from the workflow run, subject to retention settings.

### 200. How would you send an automated test report through email?

A workflow can invoke a script that reads the generated report and sends it through an approved SMTP service or email integration. Store credentials in secrets, use TLS and avoid exposing sensitive test data.

## Project Architecture & Real-World Scenarios (201–224)

### 201. Explain the architecture of your QA-API-Testing-Postman project.

The project stores Postman collections and environment configuration in Git. Newman executes the collection locally or in GitHub Actions; reporters generate JSON, JUnit XML and HTML evidence; a Python SMTP script sends the business report by email.

### 202. Why did you choose the RESTful Booker API for testing?

It provides a publicly accessible practice API with booking-related CRUD operations and authentication, making it useful for demonstrating request chaining, data validation and negative scenarios. Its availability and behavior can change, so tests should account for that.

### 203. How did you organize your Postman collection?

I grouped related requests into logical flows and used collection/environment configuration to reduce duplication. A clear structure makes execution and maintenance easier.

### 204. Why did you separate collections and environments?

The collection holds reusable requests and tests, while environments hold values that vary by target system, such as base URL and credentials. This supports reuse across QA and staging.

### 205. How did you manage reusable test scripts?

I used common Postman assertion patterns and shared variables for values passed between requests. For larger suites, common checks can be placed at folder or collection level where appropriate.

### 206. How did you handle test data in your project?

I used request payloads and Postman variables to supply test data and capture generated IDs. A fuller data-driven implementation would add CSV/JSON iteration datasets and cleanup logic.

### 207. How did you capture resource IDs between requests?

After a successful create response, a post-response script parsed the JSON and saved the generated ID into an environment variable. Later requests referenced that variable.

### 208. How did you manage test execution dependencies?

Requests were ordered so prerequisite operations, such as authentication or creation, ran before dependent retrieval, update and delete operations. Variables carried identifiers between steps.

### 209. How did you implement negative test cases?

I sent invalid or incomplete request data and asserted the API's response against expected validation behavior. Negative tests should also confirm no unintended record was created or changed.

### 210. How did you classify valid and invalid scenarios?

I grouped scenarios by business flow and input validity, then reviewed execution results separately from API behavior. A negative test is successful when the API rejects invalid input as specified.

### 211. How did you generate business-friendly execution reports?

Newman generated machine-readable execution output, and a custom JavaScript report generator summarized the results in a business-oriented HTML report. The report highlighted totals, pass/fail results and findings.

### 212. Why did you create a custom business report in addition to the Newman report?

The Newman report is useful for technical request and assertion details. The custom report makes execution outcomes and risks easier for non-technical stakeholders to understand.

### 213. How did you interpret the failed assertions in your project?

I reviewed the failed request, assertion, actual status/body and expected contract. I separated likely API behavior issues from test assumptions that might be too strict or too permissive.

### 214. What was the difference between API defects and automation assertion failures?

An API defect is incorrect product behavior relative to requirements. An automation assertion failure can also result from a wrong expectation, unstable test data or environment issue, so it needs investigation.

### 215. Why did your GitHub Actions workflow show a failure even though the email report was generated?

The workflow was designed to continue report generation and email steps after the Newman test step failed, then mark the overall job failed. This preserves a red CI result while still delivering failure evidence.

### 216. How did you configure Gmail SMTP integration?

I used Python's email and smtplib libraries with Gmail's SMTP SSL endpoint and an app password stored in GitHub Actions secrets. The script attached or embedded the generated HTML report.

### 217. What is a Gmail App Password?

It is a generated credential for an app or device when the account supports app passwords, typically with two-step verification enabled. It should be protected like a password and revoked if exposed.

### 218. Why did you use Python SMTP for email reporting in a JavaScript-based testing project?

The test execution and custom report generation were JavaScript/Newman based, while Python provided a small, standard-library email utility. Using Python for this supporting task did not change the test runtime.

### 219. How did you manage dependencies using package.json?

package.json declares project metadata, dependencies and repeatable npm scripts such as API execution and report generation. It gives contributors a consistent way to install and run the project.

### 220. What is the purpose of package-lock.json?

It records the resolved dependency tree and versions so npm installs are more reproducible. It should generally be committed with package.json.

### 221. How did you handle test failures in the CI/CD pipeline?

The workflow captured the Newman exit status, continued steps needed to generate and publish reports, and then failed the job when tests had failed. This prevents report delivery from hiding a test failure.

### 222. What would you improve in your existing project?

I would strengthen contract-specific assertions, add structured data-driven iterations, improve test data setup and cleanup, add environment-safe secret handling, and introduce API/database checks where access is available.

### 223. How would you execute the same tests across QA, staging and production environments?

Use separate environment configurations for base URLs and credentials while keeping the collection unchanged. Restrict destructive tests in production and use approved test accounts and data.

### 224. How would you prevent test data collisions during parallel execution?

Generate unique identifiers per run, isolate test accounts or namespaces, avoid shared mutable records and use cleanup routines. Coordinate rate limits and resource dependencies.

## Advanced API Testing & SDET Scenarios (225–249)

### 225. What is data-driven API testing?

Data-driven testing runs the same test logic against multiple datasets. It improves coverage of valid, invalid and boundary inputs without duplicating test scripts.

### 226. How would you implement CSV-based data-driven testing in Postman?

Create a CSV with column headers and one test record per row, then supply it to the Collection Runner or Newman with the iteration data option. Reference each column as a variable and assert results per iteration.

### 227. How would you implement JSON-based data-driven testing?

Create a JSON array of test records and pass it as iteration data to the runner. Use the provided variables in request bodies and scripts, and ensure the JSON structure matches the runner's expectations.

### 228. What is the difference between data-driven testing and parameterized testing?

Both run tests with varying inputs. Data-driven testing emphasizes external datasets such as CSV/JSON, while parameterization is the broader technique of supplying different arguments to the same test.

### 229. How would you validate API data against a database?

Call the API, capture identifiers and expected values, then query the authorized test database using a read-only or controlled test connection. Compare source/API/database values and clean up test data safely.

### 230. How would you validate source-to-target data consistency?

Define source-to-target mappings, extract comparable datasets, normalize formats and compare record counts, keys, field values and aggregates. Investigate rejects, duplicates and transformation rules.

### 231. How would you validate data transformations performed by an API?

Prepare inputs with known expected outputs and verify calculations, mappings, rounding, null handling and edge cases. Compare the response and persisted result with an independently calculated expected result.

### 232. How would you test an API that processes 100,000 records?

Use controlled representative datasets, test batch limits and asynchronous behavior, and measure throughput, latency and resource impact with a load-testing tool. Verify counts, rejects, duplicates and data integrity after processing.

### 233. How would you test an API that returns paginated data across multiple pages?

Request every page until completion, collect stable record keys and compare the combined result with the expected dataset. Check for gaps, duplicates, ordering and changes during pagination.

### 234. How would you test an API that depends on multiple downstream services?

Test successful integration, timeouts, partial failures, invalid downstream responses and retries. Use mocks or service virtualization for deterministic cases, then run selected end-to-end tests.

### 235. How would you test an API when a downstream service is unavailable?

Simulate the dependency failure in a controlled environment and verify timeout, fallback, retry and error behavior. Confirm the API does not expose internals or leave inconsistent state.

### 236. How would you test retry mechanisms?

Cause a transient failure and verify retry count, delay/backoff, idempotency and eventual outcome. Also test non-retryable errors and ensure retries do not duplicate side effects.

### 237. How would you test duplicate webhook events?

Deliver the same event identifier more than once and verify the consumer processes it idempotently. Confirm duplicate delivery does not create duplicate business transactions.

### 238. How would you test asynchronous APIs?

Verify the initial acknowledgement and job ID, poll the status endpoint or await a callback, and validate completion, failure, timeout and final data. Use bounded polling rather than infinite waits.

### 239. How would you validate an event-driven API integration?

Verify event schema, routing, correlation IDs, delivery, consumer processing, retry and dead-letter behavior. Confirm the resulting business state and account for eventual consistency.

### 240. What is contract testing, and how would you implement it?

Contract testing verifies provider-consumer expectations. Define an OpenAPI or consumer-driven contract, validate provider responses against it and run compatibility checks in CI.

### 241. What is mocking in API testing?

Mocking simulates an API or dependency with predefined responses. It enables isolated tests for success, errors and edge cases when the real service is unavailable or nondeterministic.

### 242. How would you test an API when the backend is not ready?

Use a mock server or agreed API contract to simulate expected responses. Validate client integration and request construction, then repeat critical tests against the real backend when available.

### 243. How would you design API tests for microservices?

Define service-level contract and component tests, then add focused integration and end-to-end flows. Use correlation IDs, isolated test data, service virtualization and clear ownership of failures.

### 244. How would you test API performance under concurrent requests?

Use a load-testing tool to generate controlled concurrent traffic and measure latency percentiles, throughput, error rate and resource use. Verify data correctness and avoid relying on a single Postman response-time assertion.

### 245. What is the difference between load testing and stress testing?

Load testing evaluates behavior under expected or forecast workload. Stress testing pushes beyond normal capacity to identify breaking points and recovery behavior.

### 246. How would you integrate API automation with Docker?

Package the test runtime and dependencies in a Docker image, pass environment configuration securely at runtime and execute tests as a container command. Publish reports through mounted volumes or CI artifacts.

### 247. How would you migrate a Postman/Newman project to Python and Pytest?

Map each collection request and assertion to Python Requests calls and Pytest tests. Move environments to configuration, data files to fixtures/parameterization, reporting to pytest plugins and CI execution to the same workflow.

### 248. What are the advantages and disadvantages of Postman/Newman compared with Python/Pytest?

Postman/Newman is quick to author and accessible for API exploration, with built-in request organization. Python/Pytest offers stronger programming flexibility, reusable libraries and integration with data/database tooling, but requires more framework development.

### 249. If you were asked to build an enterprise-level API automation framework from scratch, what architecture and components would you choose?

I would use a layered design: configuration and secrets, API client/request layer, test data and factories, schema/business validators, fixtures and test suites, logging/reporting, and CI orchestration. I would add contract, database, security and performance layers based on requirements, with parallel-safe data management.

## Project-specific interview positioning

Your current project demonstrates Postman collection-based API testing, JavaScript response assertions, Newman command-line execution, GitHub Actions CI/CD, JSON/JUnit/HTML reporting, a custom business report and Python-based SMTP email delivery.

Do not describe database validation, comprehensive CSV/JSON data-driven testing, load testing or full security testing as completed unless you add and execute those capabilities. You can discuss them as planned extensions.

A strong project answer follows this structure: **objective → architecture → test coverage → execution → reporting → findings → improvements**.

### 250. How do you decide which API tests should run in every CI build versus nightly?

Run fast, deterministic, high-value smoke and core regression tests on every pull request or commit. Schedule broader integration, security, performance and long-running scenarios separately, while keeping critical failures visible and publishing reports for every run.
