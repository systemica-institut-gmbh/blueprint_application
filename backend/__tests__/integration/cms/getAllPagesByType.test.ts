import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "index";
import { login } from "__tests__/common/login";

describe("getAllPagesByType Controller", () => {
    it("should retrieve all CMS pages of a specified type with associated kits", async () => {
        const response = await login(request);
        const token = response.body?.data?.token;

        const payload = {
            kit: true,
            pageType: 1,
        };

        const getAllByPageTypeResponse = await request(app)
            .post("/api/cms/getAllByPageType")
            .set("x-access-token", token)
            .send(payload);

        expect(getAllByPageTypeResponse.status).toBe(200);
        expect(getAllByPageTypeResponse.body).toHaveProperty("message", "Daten erfolgreich abgerufen");
        expect(getAllByPageTypeResponse.body).toHaveProperty("data");

        // const { data } = getAllByPageTypeResponse.body;
        // expect(Array.isArray(data)).toBe(true);

    });
});

