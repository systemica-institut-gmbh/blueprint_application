import app from "../../../index";
import { login } from "../../common/login";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for /save endpoint", () => {
  it("Save CMS with valid data", async () => {
    const loginResponse = await login(request);
    const token = loginResponse.body?.data?.token;
    const response = await request(app)
      .post("/api/cms/save")
      .set("x-access-token", token)
      .send({
        urlTxt: "test5-url", //This field should be unique(update this string to a unique value if the test fails)
        picture: "picture-link",
        indexPage: true,
        structuredData: "{}",
        metaTitle: "Sample Meta Title",
        metaDesc: "Sample Meta Description",
        metaKeywords: ["keyword1", "keyword2"],
        page: "Sample Page",
        pageType: 1,
        kit: JSON.stringify([
          {
            component: "Header",
            componentArr: [],
            componentObj: { text: "Header Text" },
          },
        ]),
      });
    // logger.info(response.body);

    expect(response.status).toBe(200);
    expect(response.body).toBeDefined();
  }, 3000);
});
