import { login } from "__tests__/common/login";
import { ticket } from "__tests__/common/ticket";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for ticket (categories) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);

  let categoryId: string;
  it("Get all categories", async () => {
    const response = await request(app)
      .get(`/api/ticket/getCategories`)
      .set("x-access-token", token)
      .expect(200);

    categoryId = response.body?.data?.list?.[0]?._id;

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update ticker category (with invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateCategory/invalid_id`)
      .send({
        categoryId,
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticker category (with invalid category id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateCategory/${_ticket._id}`)
      .send({
        categoryId: "invalid_id",
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticket category (without required fields)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateCategory/${_ticket._id}`)
      .send({})
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticket category", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateCategory/${_ticket._id}`)
      .send({
        categoryId,
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Delete ticket category (with invalid ticket id)", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteCategory/invalid_id`)
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Delete ticket category", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteCategory/${_ticket._id}`)
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });
});
