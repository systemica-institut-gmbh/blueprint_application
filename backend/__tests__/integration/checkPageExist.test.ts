
import request from "supertest";
import { describe, it, expect } from "vitest";
import { app } from "../../index"
import { Application, RequestHandler } from 'express';
import { mongoose } from "@blueprint/shared/config";


const payload = {
  urlTxt: "Kontakt",
  id: "676964a70cf61319eb1807d3",
};

describe("checkPageExist Controller", () => {
  it("should check if a page exists and return the appropriate status", async () => {
    // Wait for 3 seconds before proceeding
    await new Promise((resolve) => setTimeout(resolve, 3000));

    const response = await request(app)
      .post("/api/cms/checkPageExist")
      .set("Content-Type", "application/json")
      .send(payload);

    expect(response.status).toBe(200);
  }, 60000);
});


// const payload={ email: "superadmin@blueprint.com", password: "Blueprint@2024" }

// describe('checkPageExist Controller', () => {
//   it('should pass a simple truthy test' ,async() => {
//     // i want to wait for 3 seconds
//     await new Promise((resolve) => setTimeout(resolve, 10000));
//     const response = await  request(app)
//       .post("/api/auth/login")
//       .set('Content-Type', 'application/json')
//       .send(payload)
//       console.log("MONGOOSE",mongoose.connection.readyState);

//       // console.log(getEndpoints(app));
//       expect(response.status).toBe(200);
//       console.log(response.body);
//       console.log(payload);
//   }, 60000);
// });

