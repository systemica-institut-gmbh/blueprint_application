import app from "../../../index";
import { login } from "../../common/login";
import request from "supertest";
import { describe, it, expect } from "vitest";
import logger from "@blueprint/shared/utils/logging/logger";

describe("API Integration test for file sanitation endpoints", async () => {
  const token = (await login(request))?.data?.token;

  it("Get file sanitation token", async () => {
    const response = await request(app)
      .post("/api/fileSanitation/getSanitationToken")
      .set("x-access-token", token)
      .expect(200);

    logger.info(response.body);

    expect(response.body).toBeDefined();
    expect(response.body.data).toBeDefined();
  });

  it("Process file (without file)", async () => {
    const response = await request(app)
      .post("/api/fileSanitation/processFile")
      .set("x-access-token", token)
      .expect(400);

    expect(response.body).toBeDefined();
    expect(response.body.error).toBeDefined();
  });

  it("Process file (with invalid file)", async () => {
    const fileToken = (
      await request(app)
        .post("/api/fileSanitation/getSanitationToken")
        .set("x-access-token", token)
    )?.body?.data?.token;

    const buffer = Buffer.from("Hello, World!");

    const response = await request(app)
      .post("/api/fileSanitation/processFile")
      .set("x-access-token", token)
      .attach("file", buffer, "test.txt")
      .field("token", fileToken)
      .expect(500);

    expect(response.body).toBeDefined();
    expect(response.body.error).toBeDefined();
  });

  it("Process file (with valid file)", async () => {
    const fileToken = (
      await request(app)
        .post("/api/fileSanitation/getSanitationToken")
        .set("x-access-token", token)
    )?.body?.data?.token;

    const buffer = Buffer.from("Hello, World!");

    const response = await request(app)
      .post("/api/fileSanitation/processFile")
      .set("x-access-token", token)
      .attach("file", buffer, "test.jpeg")
      .field("token", fileToken)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body.data).toBeDefined();
  });
});
