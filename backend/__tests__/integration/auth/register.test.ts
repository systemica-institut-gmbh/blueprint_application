import app from "../../../index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for register endpoints", () => {
  const email = `test${Math.floor(Math.random() * 100)}@blueprint.com`;
  it("Using valid register credentials", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        email,
        password: "123456",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Using invalid register credentials (missing email and password)", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({})
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid register credentials (missing password)", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "test@blueprint.com" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid register credentials (missing email)", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ password: "123456" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid register credentials (invalid email)", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "test", password: "123456" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Using invalid register credentials (email already exists)", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "superadmin@blueprint.com", password: "123456" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  // this test should fail but instead it passes because the password length is not validated
  it("Using invalid register credentials (password too short)", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "msayem089@gmail.com", password: "123" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });
});
