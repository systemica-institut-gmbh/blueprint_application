import { login } from "__tests__/common/login";
import { ticket, classification } from "__tests__/common/ticket";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for ticket (classification) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);
  const _classification = await classification();

  it("Get classification", async () => {
    const response = await request(app)
      .get(
        `/api/ticket/getClassifications/${_classification?.classificationNumber}`
      )
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update classification (with invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateClassification/invalid_ticket_Id`)
      .set("x-access-token", token)
      .send({
        classificationNumber: _classification?.classificationNumber,
        classificationId: _classification?._id,
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update classification", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateClassification/${_ticket._id}`)
      .set("x-access-token", token)
      .send({
        classificationNumber: _classification?.classificationNumber?.toString(),
        classificationId: _classification?._id,
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Delete classification (with invalid ticket id)", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteClassification/invalid_ticket_Id`)
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Delete classification", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteClassification/${_ticket._id}`)
      .set("x-access-token", token)
      .send({
        classificationNumber: _classification?.classificationNumber?.toString(),
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });
});
