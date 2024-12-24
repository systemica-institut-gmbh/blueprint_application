import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("Demo Integration Test for /checkPageExist", () => {
  it("should return a status code", async () => {
    // console.log(app);

    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "superadmin@blueprint.com", password: "Blueprint@2024" });

    console.log(response.status);

    // expect(response.status).toBeGreaterThanOrEqual(200);
    // expect(response.status).toBeLessThan(500);
  });
});
