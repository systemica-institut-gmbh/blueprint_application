import request from "supertest";
import { describe, it, expect } from "vitest";
import { app } from "../../index"

const payload = {
  indexPage: true,
  structuredData: "",
  metaTitle: "Sample Meta Title",
  metaDesc: "Sample Meta Description",
  metaKeywords: ["keyword1", "keyword2"],
  urlTxt: "sample-page",
  page: "Sample Page",
  picture: "sample-image-url",
  pageType: 1,
  kit: JSON.stringify([
    {
      component: "SampleComponent",
      componentArr: ["item1", "item2"],
      componentObj: { key1: "value1" },
    },
  ]),
};

describe("save Controller", () => {
  it("should save a new CMS page and return the appropriate response", async () => {
    // Wait for 3 seconds before proceeding
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Send the request to the API
    const response = await request(app)
      .post("/api/cms/save")
      .set("Content-Type", "application/json")
      .send(payload);

    expect(response.status).toBe(403);
  }, 60000); 
});
