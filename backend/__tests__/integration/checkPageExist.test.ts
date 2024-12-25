import { login } from "__tests__/common/login";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("Demo Integration Test for /checkPageExist", () => {
  it("should return a status code", async () => {
    // console.log(app);

    const response = await login(request);

    const token = response.body?.data?.token;

    const response2 = await request(app)
      .post("/api/checkPageExist")
      .set("x-access-token", token)
      .send({ urlTxt: "Impressum-und-Datenschutz" });

    console.log(response2.body);

    // expect(response.status).toBeGreaterThanOrEqual(200);
    // expect(response.status).toBeLessThan(500);
  });
});
