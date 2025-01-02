import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "index"
import { login } from "__tests__/common/login";

describe("checkPageExist Controller", () => {
  it("should check if a page exists and return the appropriate status", async () => {

    const loginResponse = await login(request);

    const token = loginResponse.body?.data?.token;

    const response = await request(app)

      .post("/api/cms/checkPageExist")
      .set("x-access-token", token)
      .send({ urlTxt: "Kontakt" });

    expect(response.status).toBe(409);
  });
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

