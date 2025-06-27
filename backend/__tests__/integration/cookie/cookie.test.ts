import app from "../../../index";
import { login } from "../../common/login";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for cookie endpoints", async () => {
  const token = (await login(request))?.data?.token;

  it("Set necessary cookies", async () => {
    const response = await request(app)
      .post("/api/cookies/set-necessary")
      .set("x-access-token", token)
      .send({
        cookies: [
          {
            name: "necessary-cookie-1",
            value: "necessary-cookie-1-value",
          },
          {
            name: "necessary-cookie-2",
            value: "necessary-cookie-2-value",
          },
        ],
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Set necessary cookies (without name)", async () => {
    const response = await request(app)
      .post("/api/cookies/set-necessary")
      .set("x-access-token", token)
      .send({
        cookies: [
          {
            value: "necessary-cookie-1-value",
          },
          {
            name: "necessary-cookie-2",
            value: "necessary-cookie-2-value",
          },
        ],
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Delete all cookies", async () => {
    const response = await request(app)
      .delete("/api/cookie/delete-all")
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Set cookie", async () => {
    const response = await request(app)
      .post("/api/cookie/set")
      //   .set("x-access-token", token)
      .send({
        name: "cookie-1",
        value: "cookie-1-value",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Set cookie (without name)", async () => {
    const response = await request(app)
      .post("/api/cookie/set")
      .set("x-access-token", token)
      .send({
        value: "cookie-1-value",
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Delete cookie", async () => {
    const response = await request(app)
      .delete("/api/cookie/delete")
      .set("x-access-token", token)
      .send({
        name: "cookie-1",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });
});
