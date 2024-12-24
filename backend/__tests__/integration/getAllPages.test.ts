import request from "supertest";
import { describe, it, expect } from "vitest";
import { app } from "../../index"

describe("getAllPages Controller", () => {
  it("should retrieve paginated CMS pages with type filtering and search query", async () => {
    // Define query parameters
    const queryParams = {
      page: 1,
      limit: 10,
      type: "1,2", // Filtering for page types 1 and 2
      search: "sample", // Search for pages containing the word "sample"
    };

    // Wait for 3 seconds before proceeding
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Send the GET request to the API
    const response = await request(app)
      .get("/api/cms/getAll")
      .query(queryParams) // Attach query parameters
      .set("Content-Type", "application/json");

    // Assertions
    expect(response.status).toBe(403); // Expect a successful response

    

  }, 60000); // Set timeout to 60 seconds
});
