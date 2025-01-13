import { login } from "__tests__/common/login";
import { ticket } from "__tests__/common/ticket";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";
import logger from "@blueprint/shared/utils/logger";

describe("API Integration test for ticket (message) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);

  it("Create ticket message (without attachments)", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketMessage/${_ticket?._id}`)
      .send({
        messageType: "internal_comment",
        text: "Test Ticket",
        textAsHtml: "Test Ticket",
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Create ticket message (with attachments)", async () => {
    const buffer = Buffer.from("Test Ticket");
    const response = await request(app)
      .post(`/api/ticket/createTicketMessage/${_ticket?._id}`)
      .field("messageType", "internal_comment")
      .field("text", "Test Ticket")
      .field("textAsHtml", "Test Ticket")
      .attach("attachments", buffer, "test.txt")
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Create ticket message (missing required fields)", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketMessage/${_ticket?._id}`)
      .send({
        text: "Test Ticket",
      })
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Create ticket message (invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketMessage/123`)
      .send({
        messageType: "internal_comment",
        text: "Test Ticket",
        textAsHtml: "Test Ticket",
      })
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  let messageId: string;

  it("Get ticket messages", async () => {
    const response = await request(app)
      .get(`/api/ticket/getTicketMessages/${_ticket?._id}`)
      .set("x-access-token", token)
      .expect(200);

    messageId = response.body?.data?.list?.[0]?._id;

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Get ticket messages (invalid ticket id)", async () => {
    const response = await request(app)
      .get(`/api/ticket/getTicketMessages/123`)
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticket message", async () => {
    logger.info("messageId", messageId);

    const response = await request(app)
      .post(`/api/ticket/updateTicketMessage/${messageId}`)
      .send({
        messageText: "Updated Test Ticket",
        messageHtml: "Updated Test Ticket",
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Update ticket message (with invalid message id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketMessage/123`)
      .send({
        messageText: "Updated Test Ticket",
        messageHtml: "Updated Test Ticket",
      })
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Delete ticket message (with invalid message id)", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteTicketMessage/123`)
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Delete ticket message", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteTicketMessage/${messageId}`)
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });
});
