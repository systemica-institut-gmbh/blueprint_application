import { login } from "__tests__/common/login";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for /updateKit endpoint", () => {
    it("Update Kit with valid data", async () => {
        // Login to get the token
        const loginResponse = await login(request);
        const token = loginResponse.body?.data?.token;

        // Use actual database values
        const validCmsId = "676b1717fdb5c4025584e889";
        const validKit = JSON.stringify([
            {
                component: "updated Header",
                componentArr: [],
                componentObj: { text: "Updated Header Text" },
            },
        ]);

        // Send the request to the API
        const response = await request(app)
            .post("/api/cms/updateKit")
            .set("x-access-token", token)
            .send({
                id: validCmsId,
                kit: validKit,
            });

        // Validate the response
        expect(response.status).toBe(200);
        expect(response.body).toBeDefined();
    });

    it("Update Kit with invalid ID", async () => {
        // Login to get the token
        const loginResponse = await login(request);
        const token = loginResponse.body?.data?.token;

        // Use an invalid CMS ID
        const invalidCmsId = "invalid-id";
        const validKit = JSON.stringify([
            {
                component: "Header",
                componentArr: [],
                componentObj: { text: "Updated Header Text" },
            },
        ]);

        // Send the request to the API
        const response = await request(app)
            .post("/api/cms/updateKit")
            .set("x-access-token", token)
            .send({
                id: invalidCmsId,
                kit: validKit,
            });

        // Validate the response
        expect(response.status).toBe(500);
    });
});
