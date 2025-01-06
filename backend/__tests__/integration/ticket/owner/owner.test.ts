import { login } from "__tests__/common/login";
import { ticket } from "__tests__/common/ticket";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for ticket (assign owner) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);

  let ticketOwnerId: string;
  it("Get all ticket owners", async () => {
    const response = await request(app)
      .get(`/api/ticket/ticketOwners`)
      .set("x-access-token", token)
      .expect(200);

    ticketOwnerId = response.body?.data?.list?.[0]?._id;

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Assign ticket owner (with invalid field)", async () => {
    const response = await request(app)
      .post(`/api/ticket/assignTicketOwner/${_ticket._id}`)
      .set("x-access-token", token)
      .send({ ticketOwnerId })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Assign ticket owner (with invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/assignTicketOwner/invalidId`)
      .set("x-access-token", token)
      .send({ ownerId: ticketOwnerId })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Assign ticket owner", async () => {
    const response = await request(app)
      .post(`/api/ticket/assignTicketOwner/${_ticket._id}`)
      .set("x-access-token", token)
      .send({ ownerId: ticketOwnerId })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });
});
