import app from "../../index";
import request from "supertest";
import { login } from "./login";
import { TicketClassification } from "@blueprint/shared/models/ticket/ticketClassification";

export const ticket = async (request: request.SuperTestStatic) => {
  const token = (await login(request))?.data?.token;
  const response = await request(app)
    .get("/api/ticket/getTickets")
    .set("x-access-token", token);

  return response.body?.data?.list?.[0] as { _id: string };
};

export const classification = async () => {
  const classification = await TicketClassification.findOne();
  return classification;
};
