import { login } from "__tests__/common/login";
import { ticket } from "__tests__/common/ticket";
import { anonUser } from "__tests__/common/user";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for ticket (deviated) endpoints", async () => {
  const token = (await login(request))?.data?.token;
  const _ticket = await ticket(request);
  const _anonUser = await anonUser();

  it("Update deviated user", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateAnonUser`)
      .send({
        ticketId: _ticket._id,
        anonUserId: _anonUser?._id,
        email: 'annonymous@blueprint.com',
      })
      .set("x-access-token", token)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body?.message).toBeDefined();
  });

  it("Update deviated user (with missing required fields)", async () => {
    const response = await request(app)
      .post(`/api/ticket/updateAnonUser`)
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body?.error).toBeDefined();
  });
});
