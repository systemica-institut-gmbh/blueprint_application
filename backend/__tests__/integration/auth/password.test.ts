import app from "../../../index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for password endpoints", () => {
  it("Requesting password reset link with valid email", async () => {
    const response = await request(app)
      .post("/api/password/forgotPassword")
      .send({ email: "msayem089@gmail.com" })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Requesting password reset link with invalid email", async () => {
    const response = await request(app)
      .post("/api/password/forgotPassword")
      .send({ email: "invalid-email" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Resetting password with valid id and short password", async () => {
    const response = await request(app)
      .put("/api/password/resetPassword")
      .send({ id: "676c151edddfbad919036e93", newPassword: "543496" })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  // This reset the password beside's the email also. So it needs to be fixed.
  it("Resetting password with valid id and long password", async () => {
    const response = await request(app)
      .put("/api/password/resetPassword")
      .send({ id: "676c151edddfbad919036e93", newPassword: "123456789" })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Resetting password with invalid credentials (invalid id)", async () => {
    const response = await request(app)
      .put("/api/password/resetPassword")
      .send({ id: "invalid-id", newPassword: "newPassword" })
      .expect(500);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });
});
