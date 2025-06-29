import app from "../../../index";
import { login } from "../../common/login";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for user endpoints", async () => {
  const token = (await login(request))?.data?.token;
  it("Get user by id", async () => {
    const response = await request(app)
      .post("/api/user/getById")
      .set("x-access-token", token)
      .send({ id: "676d7a89a638785debf1c70b" })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update user details", async () => {
    const response = await request(app)
      .post("/api/user/updateUserDetails")
      .set("x-access-token", token)
      .send({
        _id: "676d7a89a638785debf1c70b",
        titel: "Superadmin",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update user details (without id)", async () => {
    const response = await request(app)
      .post("/api/user/updateUserDetails")
      .set("x-access-token", token)
      .send({
        titel: "Superadmin",
      })
      .expect(409);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update user note", async () => {
    const response = await request(app)
      .patch("/api/user/updateUserNote")
      .set("x-access-token", token)
      .send({
        id: "676d7a89a638785debf1c70b",
        note: "This is a test note",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update user credentials (without id)", async () => {
    const response = await request(app)
      .post("/api/user/updateUserEmailPass")
      .set("x-access-token", token)
      .send({
        email: "superadmin1@blueprint.com",
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update user credentials (email only)", async () => {
    const response = await request(app)
      .post("/api/user/updateUserEmailPass")
      .set("x-access-token", token)
      .send({
        _id: "676d7a89a638785debf1c70b",
        email: "superadmin1@blueprint.com",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update user credentials (wrong old password)", async () => {
    const response = await request(app)
      .post("/api/user/updateUserEmailPass")
      .set("x-access-token", token)
      .send({
        _id: "676d7a89a638785debf1c70b",
        password: "password",
        newPassword: "password1",
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update user credentials (correct old password)", async () => {
    const response = await request(app)
      .post("/api/user/updateUserEmailPass")
      .set("x-access-token", token)
      .send({
        _id: "676d7a89a638785debf1c70b",
        password: "Blueprint@2024",
        newPassword: "password",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Create user bank", async () => {
    /*
    This account already have bank details in the database so it will return 409
    I tested this with a new account and it worked fine
    */
    const response = await request(app)
      .post("/api/user/bank")
      .set("x-access-token", token)
      .send({
        accountNumber: "123456789",
        branchCode: "123456",
        accountHolderName: "Superadmin",
        countryCode: "ZA",
        iban: "123456789",
      })
      .expect(409);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Create user bank (missing fields)", async () => {
    const response = await request(app)
      .post("/api/user/bank")
      .set("x-access-token", token)
      .send({
        branchCode: "123456",
        accountHolderName: "Superadmin",
        countryCode: "ZA",
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Set discount", async () => {
    const response = await request(app)
      .post("/api/user/discount")
      .set("x-access-token", token)
      .send({
        userId: "676d7a89a638785debf1c70b",
        discount: 10,
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Set discount (missing fields)", async () => {
    const response = await request(app)
      .post("/api/user/discount")
      .set("x-access-token", token)
      .send({
        discount: 10,
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Set discount (invalid discount)", async () => {
    const response = await request(app)
      .post("/api/user/discount")
      .set("x-access-token", token)
      .send({
        userId: "676d7a89a638785debf1c70b",
        discount: -10,
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Get all users and anon users", async () => {
    const response = await request(app)
      .get("/api/user/get-users-and-anonusers")
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });
});
