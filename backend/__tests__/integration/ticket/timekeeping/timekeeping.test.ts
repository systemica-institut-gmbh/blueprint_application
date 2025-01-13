import { login } from "__tests__/common/login";
import { ticket } from "__tests__/common/ticket";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";
import logger from "@blueprint/shared/utils/logger";

describe("API Integration test for ticket (timekeeping) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);

  it("Create ticket time keeping", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketTimekeeping/${_ticket?._id}`)
      .send({
        description: "Test Ticket time keeping",
        timeMs: Math.floor(Math.random() * 1000000),
        date: new Date(
          Date.now() - Math.floor(Math.random() * 1000000000000)
        ).toISOString(),
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Create ticket time keeping (with invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketTimekeeping/invalid_id`)
      .send({
        description: "Test Ticket time keeping",
        timeMs: Math.floor(Math.random() * 1000000),
        date: new Date(
          Date.now() - Math.floor(Math.random() * 1000000)
        ).toISOString(),
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Create ticket time keeping (without token)", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketTimekeeping/${_ticket?._id}`)
      .send({
        description: "Test Ticket time keeping",
        timeMs: 60000,
        date: new Date().toISOString(),
      })
      .expect(403);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  let timeKeepingId: string;

  it("Get all ticket time keepings", async () => {
    const response = await request(app)
      .get(`/api/ticket/getTicketTimekeepings/${_ticket?._id}`)
      .set("x-access-token", token)
      .expect(200);

    timeKeepingId = response.body?.data?.list?.[0]?._id;

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Update ticket time keeping", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketTimekeeping/${timeKeepingId}`)
      .send({
        description: "Test Ticket time keeping updated",
        timeMs: 120000,
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Update ticket time keeping (with invalid time keeping id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketTimekeeping/invalid_id`)
      .send({
        description: "Test Ticket time keeping updated",
        timeMs: 120000,
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Delete ticket time keeping (with invalid time keeping id)", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteTicketTimeKeeping/invalid_id`)
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Delete ticket time keeping", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteTicketTimeKeeping/${timeKeepingId}`)
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Get all time evaluation", async () => {
    const response = await request(app)
      .get(`/api/ticket/getAllTimeEvaluation`)
      .set("x-access-token", token)
      .expect(200);

    logger.info(response.body);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });
});
