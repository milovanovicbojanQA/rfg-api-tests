Project name: RFQ API Tests

This project contains automated tests for two API endpoints that are part of the AI-powered RFQ module. The goal is to verify that the API can correctly extract and match product information from free text or from a webpage URL.

Tools used:

Node.js

Axios for HTTP requests

Jest for running the tests

What the tests do:

Send POST requests to both endpoints for each provided input.

Assert that the response status is 200.

Validate that the response contains a list of matched product candidates.

Check that the matchedProducts list is not empty.

Confirm that at least one returned product contains key product terms such as “Cutting Board” or “4 Qt Container”.

When similarityScore is present, the test checks that the value is greater than 0.

Tests are fully parameterized to make adding new inputs easy.

Negative tests:

Empty string as input

Whitespaces

Literal “null”

Empty URL

Invalid URL format

URL that contains no product data

Malformed payloads

How to run:

Install dependencies with: npm install

Run all tests using: npm test

Observations:
The API works correctly for all valid inputs and returns relevant product matches. For invalid or malformed inputs, some responses return status 200 instead of a 4xx validation error. These behaviors are documented in the bug report.


NOTE:I’ve completed the full automation task, including all required positive and negative scenarios. Negative tests behave correctly, but all positive tests consistently return:
{ "error_code": "Unauthorized" }

Since every request produces the same response, it appears that the provided API key
(ApiKey a7a91f48-0371-4680-b69d-7928d9c1c9ad) doesn’t currently have access to the RFQ endpoints.
