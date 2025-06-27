import app from "../../../index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for login endpoints", () => {
  it("Using valid login credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "superadmin@blueprint.com", password: "Blueprint@2024" });
    //   .expect(200);

    // expect(response.body).toBeDefined();
    // expect(response.body?.data).toBeDefined();
    // expect(response.body?.data?.token).toBeDefined();
    console.log(response.statusCode);
  });

  it("Using invalid login credentials (wrong password)", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "superadmin@blueprint.com", password: "wrong-password" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid login credentials (wrong email)", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "wrong-email", password: "Blueprint@2024" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid login credentials (missing email)", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ password: "Blueprint@2024" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid login credentials (missing password)", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "superadmin@blueprint.com" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid login credentials (missing email and password)", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({})
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });
});
