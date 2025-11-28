BUG REPORT (5 positive, 5 negative)

Title: Free text – Cutting Board
Environment: Dev
Steps: Send POST to /api/rfq/upload-free-text with the text describing a polyethylene cutting board.
Actual: API returns matchedProducts with correct product.
Expected: matchedProducts should contain the term “Cutting Board”.
Severity: Medium
Priority: High

Title: Free text – 4 Qt Container
Environment: Dev
Steps: Send POST with text describing the 4 Qt polypropylene container.
Actual: API returns a list containing valid matches.
Expected: Should include a match containing “4 Qt Container”.
Severity: Medium
Priority: High

Title: URL HTML – Cutting Board
Environment: Dev
Steps: Send POST to /api/rfq/upload-url-html with the cutting board URL.
Actual: Returns matchedProducts.
Expected: List should include a product containing “Cutting Board”.
Severity: Medium
Priority: High

Title: URL HTML – 4 Qt Container
Environment: Dev
Steps: Send POST with the container URL.
Actual: Returns valid product matches.
Expected: Should include a match containing “4 Qt Container”.
Severity: Medium
Priority: High

Title: Similarity Score Present
Environment: Dev
Steps: Send POST to any RFQ endpoint.
Actual: similarityScore is present in the product data.
Expected: similarityScore should be greater than zero.
Severity: Low
Priority: Medium

Negative findings:

Title: Empty free text
Environment: Dev
Steps: Send POST with an empty string.
Actual: API returns 200 with empty matchedProducts.
Expected: Should return a 4xx validation error.
Severity: Medium
Priority: High

Title: Null free text
Environment: Dev
Steps: Send POST with null value.
Actual: Returns 200 or an unclear error.
Expected: Should return a proper 4xx bad request.
Severity: Medium
Priority: High

Title: Invalid URL
Environment: Dev
Steps: Send POST with “invalid-url”.
Actual: API returns 404.
Expected: Should return a clear 4xx stating the URL is invalid.
Severity: Medium
Priority: High

Title: URL with no product
Environment: Dev
Steps: Send POST with a URL that contains no product data.
Actual: matchedProducts returned empty.
Expected: Empty array is correct, but the response should provide a clearer message about no matches found.
Severity: Low
Priority: Medium

Title: Whitespaces in free text
Environment: Dev
Steps: Send POST with only whitespace characters.
Actual: Returns 200 with empty matchedProducts.
Expected: Should return a validation error (4xx).
Severity: Medium
Priority: High
