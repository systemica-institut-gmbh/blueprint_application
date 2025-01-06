import { login } from "__tests__/common/login";
import { ticket } from "__tests__/common/ticket";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for ticket (note) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);

  it("Create ticket note", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketNote/${_ticket?._id}`)
      .send({
        text: "Test Ticket note",
        textAsHtml: "Test Ticket note",
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Create ticket note (invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/createTicketNote/invalid_id`)
      .send({
        text: "Test Ticket note",
        textAsHtml: "Test Ticket note",
      })
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  let noteId: string;
  it("Get all ticket notes", async () => {
    const response = await request(app)
      .get(`/api/ticket/getTicketNotes/${_ticket?._id}`)
      .set("x-access-token", token)
      .expect(200);

    noteId = response.body?.data?.list?.[0]?._id;

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update ticket note", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketNote/${noteId}`)
      .send({
        text: "Test Ticket note updated",
        textAsHtml: "Test Ticket note updated",
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Update ticket note (invalid note id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketNote/invalid_id`)
      .send({
        text: "Test Ticket note updated",
        textAsHtml: "Test Ticket note updated",
      })
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Delete ticket note (invalid note id)", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteTicketNote/invalid_id`)
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Delete ticket note", async () => {
    const response = await request(app)
      .delete(`/api/ticket/deleteTicketNote/${noteId}`)
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });
});
