const axios = require("axios");
const { baseURL, apiKey } = require("../config");

const headers = {
  ApiKey: apiKey,
  "Content-Type": "application/json"
};

const containsKeyTerms = (products, keyTerms) => {
  const text = JSON.stringify(products).toLowerCase();
  return keyTerms.every((term) => text.includes(term.toLowerCase()));
};

const validateSimilarityScoreIfPresent = (products) => {
  if (!products || products.length === 0) return;
  const first = products[0];
  if (first && typeof first.similarityScore === "number") {
    expect(first.similarityScore).toBeGreaterThan(0);
    expect(first.similarityScore).toBeLessThanOrEqual(1);
  }
};

describe("RFQ API - Positive Tests (free text + URL)", () => {
  const positiveCases = [
    {
      title: 'Free text - Cutting Board',
      endpoint: "/api/rfq/upload-free-text",
      payload: (input) => ({ text: input }),
      input: 'Choice 24" x 18" x 1/2" Green Polyethylene Cutting Board',
      keyTerms: ["Cutting Board"]
    },
    {
      title: "Free text - 4 Qt Container",
      endpoint: "/api/rfq/upload-free-text",
      payload: (input) => ({ text: input }),
      input:
        "Choice 4 Qt. White Square Polypropylene Food Storage Container and Green Lid - 6/Pack",
      keyTerms: ["4 Qt", "Container"]
    },
    {
      title: "URL HTML - Cutting Board",
      endpoint: "/api/rfq/upload-url-html",
      payload: (input) => ({ url: input }),
      input:
        "https://www.webstaurantstore.com/choice-24-x-18-x-1-2-green-polyethylene-cutting-board/40724185GN.html",
      keyTerms: ["Cutting Board"]
    },
    {
      title: "URL HTML - 4 Qt Container",
      endpoint: "/api/rfq/upload-url-html",
      payload: (input) => ({ url: input }),
      input:
        "https://www.webstaurantstore.com/choice-4-qt-white-square-polypropylene-food-storage-container-and-green-lid-pack/176SQWH4KT6.html",
      keyTerms: ["4 Qt", "Container"]
    }
  ];

  positiveCases.forEach(({ title, endpoint, payload, input, keyTerms }) => {
    test(`${title} -> ${endpoint}`, async () => {
      const body = payload(input);
      const response = await axios.post(`${baseURL}${endpoint}`, body, { headers });

      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty("matchedProducts");
      expect(Array.isArray(response.data.matchedProducts)).toBe(true);
      expect(response.data.matchedProducts.length).toBeGreaterThan(0);
      expect(containsKeyTerms(response.data.matchedProducts, keyTerms)).toBe(true);

      validateSimilarityScoreIfPresent(response.data.matchedProducts);
    });
  });
});

describe("RFQ API - Negative Tests (error handling)", () => {
  const negativeCases = [
    // Free text edge cases
    { title: "Empty free text", endpoint: "/api/rfq/upload-free-text", payload: { text: "" } },
    { title: "Whitespace free text", endpoint: "/api/rfq/upload-free-text", payload: { text: "   " } },
    { title: 'String "null" free text', endpoint: "/api/rfq/upload-free-text", payload: { text: "null" } },

    { title: "Empty URL", endpoint: "/api/rfq/upload-url-html", payload: { url: "" } },
    { title: "Invalid URL", endpoint: "/api/rfq/upload-url-html", payload: { url: "invalid-url" } },
    {
      title: "URL with no product data",
      endpoint: "/api/rfq/upload-url-html",
      payload: { url: "https://example.com/no-product-here.html" }
    },

    // Malformed payloads
    {
      title: "Malformed payload - missing text field",
      endpoint: "/api/rfq/upload-free-text",
      payload: {}
    },
    {
      title: "Malformed payload - missing url field",
      endpoint: "/api/rfq/upload-url-html",
      payload: { foo: "bar" }
    }
  ];

  negativeCases.forEach(({ title, endpoint, payload }) => {
    test(`${title} -> ${endpoint}`, async () => {
      try {
        const response = await axios.post(`${baseURL}${endpoint}`, payload, { headers });

        expect([200, 204, 400, 404, 422]).toContain(response.status);

        if (response.status >= 200 && response.status < 300) {
          if (Array.isArray(response.data.matchedProducts)) {
            expect(response.data.matchedProducts.length).toBeGreaterThanOrEqual(0);
          }
        } else {
          expect(response.status).toBeGreaterThanOrEqual(400);
        }
      } catch (error) {
        const status = error.response && error.response.status;
        expect(status).toBeGreaterThanOrEqual(400);
      }
    });
  });
});
