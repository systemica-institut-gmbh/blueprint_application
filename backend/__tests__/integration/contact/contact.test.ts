import app from "../../../index";
import { login } from "../../common/login";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for contact endpoints", async () => {
  const token = (await login(request))?.data?.token;

  it.only("Create contact without file", async () => {
    const response = await request(app)
      .post("/api/contact/create")
      .set("x-access-token", token)
      .send({
        anrede: "anrede",
        titel: "Titel",
        vorname: "Vorname",
        nachname: "Nachname",
        email: "msayem089@gmail.com",
        nachricht: "Nachricht",
        toEmail: "msayem089@gmail.com",
      })
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body.data).toBeDefined();
  });

  it("Create contact with file", async () => {
    const buffer = Buffer.from("Hello, World!");
    const response = await request(app)
      .post("/api/contact/create")
      .set("x-access-token", token)
      .attach("file", buffer, "hello.txt")
      .field("anrede", "Anrede")
      .field("titel", "Titel")
      .field("vorname", "Vorname")
      .field("nachname", "Nachname")
      .field("email", "msayem089@gmail.com")
      .field("nachricht", "Nachricht")
      .field("toEmail", "msayem089@gmail.com")
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body.body).toBeDefined();
  });
});
