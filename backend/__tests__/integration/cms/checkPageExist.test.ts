import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../../../index";
import { login } from "../../common/login";

describe("checkPageExist Controller", () => {
  it("should check if a page exists and return the appropriate status", async () => {
    const loginResponse = await login(request);

    const token = loginResponse.body?.data?.token;

    const response = await request(app)
      .post("/api/cms/checkPageExist")
      .set("x-access-token", token)
      .send({ urlTxt: "Kontakt" });

    expect(response.status).toBe(200);
  });
});
