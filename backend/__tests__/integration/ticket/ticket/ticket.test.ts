import { login } from "__tests__/common/login";
import { user } from "__tests__/common/user";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for ticket endpoints", async () => {
  const token = (await login(request))?.data?.token;
  it("Create ticket (without logged in user)", async () => {
    const response = await request(app)
      .post("/api/ticket/createNewTicket")
      .send({
        creatorEmail: "msayem089@gmail.com",
        ticketSubject: "Test Ticket",
        ticketDescription: "Test Ticket Description",
        text: "Test Ticket",
        textAsHtml: "Test Ticket",
      })
      .expect(403);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it(
    "Create ticket (with logged in user)",
    async () => {
      const response = await request(app)
        .post("/api/ticket/createNewTicket")
        .set("x-access-token", token)
        .send({
          creatorEmail: "msayem089@gmail.com",
          ticketSubject: "Test Ticket",
          ticketDescription: "Test Ticket Description",
          text: "Test Ticket",
          textAsHtml: "Test Ticket",
        })
        .expect(200);

      expect(response.body).toBeDefined();
      expect(response.body?.data).toBeDefined();
    },
    {
      repeats: 2,
    }
  );

  it("Create ticket (with missing required fields)", async () => {
    const response = await request(app)
      .post("/api/ticket/createNewTicket")
      .set("x-access-token", token)
      .send({
        ticketSubject: "Test Ticket",
        text: "Test Ticket",
        textAsHtml: "Test Ticket",
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Create ticket (with attachments)", async () => {
    const buffer = Buffer.from("Test File");
    const response = await request(app)
      .post("/api/ticket/createNewTicket")
      .set("x-access-token", token)
      .attach("attachments", buffer, "test.jpeg")
      .field("creatorEmail", "msayem089@gmail.com")
      .field("ticketSubject", "Test Ticket")
      .field("ticketDescription", "Test Ticket Description")
      .field("text", "Test Ticket")
      .field("textAsHtml", "Test Ticket")
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  let ticketId: string, ticketId2: string;

  it("Get all tickets", async () => {
    const response = await request(app)
      .get("/api/ticket/getTickets")
      .set("x-access-token", token)
      .expect(200);

    ticketId = response.body?.data?.list?.[0]?._id;
    ticketId2 = response.body?.data?.list?.[1]?._id;

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Get ticket by id", async () => {
    const response = await request(app)
      .get(`/api/ticket/getTicket/${ticketId}`)
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Get ticket by id (with invalid ticket id)", async () => {
    const response = await request(app)
      .get(`/api/ticket/getTicket/123`)
      .set("x-access-token", token)
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticket title", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketTitle/${ticketId}`)
      .set("x-access-token", token)
      .send({
        newTicketTitle: "Updated Ticket",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update ticket title (with invalid ticket id)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketTitle/123`)
      .set("x-access-token", token)
      .send({
        newTicketTitle: "Updated Ticket",
      })
      .expect(404);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update ticket title (with missing required fields)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateTicketTitle/${ticketId}`)
      .set("x-access-token", token)
      .send({})
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Update ticket creator", async () => {
    const response = await request(app)
      .patch("/api/ticket/updateTicketCreator")
      .set("x-access-token", token)
      .send({
        id: ticketId,
        updatedCreatorId: (await user(request))?._id,
      });

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Update ticket creator (with missing required fields)", async () => {
    const response = await request(app)
      .patch("/api/ticket/updateTicketCreator")
      .set("x-access-token", token)
      .send({
        id: ticketId,
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  //   it("Update ticket id", async () => {
  //     const response = await request(app)
  //       .patch("/api/ticket/updateTicketId")
  //       .set("x-access-token", token)
  //       .send({
  //         updatedCreatorId: (await user(request))?._id,
  //       })
  //       .expect(400);

  //     expect(response.body).toBeDefined();
  //     expect(response.body?.error).toBeDefined();
  //   });

  it("Get tickets count by status", async () => {
    const response = await request(app)
      .post("/api/ticket/getTicketsCountByStatus")
      .set("x-access-token", token)
      .send({
        ownerId: (await user(request))?._id,
        instantFetch: false,
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Merge tickets", async () => {
    const response = await request(app)
      .post("/api/ticket/merge")
      .set("x-access-token", token)
      .send({
        sourceTicketId: ticketId,
        destinationTicketId: ticketId2,
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.data).toBeDefined();
  });

  it("Merge tickets (with missing required fields)", async () => {
    const response = await request(app)
      .post("/api/ticket/merge")
      .set("x-access-token", token)
      .send({
        sourceTicketId: ticketId,
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });

  it("Merge tickets (with invalid ticket id)", async () => {
    const response = await request(app)
      .post("/api/ticket/merge")
      .set("x-access-token", token)
      .send({
        sourceTicketId: "123",
        destinationTicketId: "123",
      })
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });
});
