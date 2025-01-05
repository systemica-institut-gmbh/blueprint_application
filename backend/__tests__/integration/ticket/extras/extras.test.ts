import { login } from "__tests__/common/login";
import { ticket } from "__tests__/common/ticket";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for ticket (extras) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);

  it("Update ticker status (with invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketStatus/invalid_id`)
      .send({
        status: "open",
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticker status", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketStatus/${_ticket._id}`)
      .send({
        status: "in_progress",
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update ticket status (with invalid status)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketStatus/${_ticket._id}`)
      .send({
        status: "invalid_status",
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticket status (with missing required fields)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketStatus/${_ticket._id}`)
      .send({})
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update follow up date (with invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateFollowUpDate/invalid_id`)
      .send({
        followUpDate: "2022-12-12",
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update follow up date", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateFollowUpDate/${_ticket._id}`)
      .send({
        followUpDate: new Date().toISOString(),
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Delete follow up date (with invalid ticket id)", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteFollowUpDate/invalid_id`)
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Delete follow up date", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteFollowUpDate/${_ticket._id}`)
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });
});
