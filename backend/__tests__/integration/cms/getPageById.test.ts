import request from "supertest";
import { describe, it, expect, beforeAll } from "vitest";
import app from "index";
import { login } from "__tests__/common/login";
import Cms from "@blueprint/backend/api/models/cmsModel";

describe("getPageById Controller", () => {
    let token: string;
    let existingPageId: string;

    beforeAll(async () => {
        // Log in to get the token
        const loginResponse = await login(request);
        token = loginResponse.body?.data?.token;

        // Fetch an existing page from the database
        const existingPage = await Cms.findOne({ isDeleted: 0 }).select("_id").lean() as { _id: string } | null;
        if (existingPage) {
            existingPageId = existingPage._id.toString();
        } else {
            throw new Error("No existing pages found in the database");
        }
    });

    it("should retrieve a page by ID along with its kits", async () => {
        const response = await request(app)
            .post("/api/cms/getById")
            .set("x-access-token", token)
            .send({ id: existingPageId });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Daten erfolgreich abgerufen");

        const data = response.body.data;

        expect(data).toHaveProperty("_id", existingPageId);
        expect(data).toHaveProperty("page");
        expect(data).toHaveProperty("urlTxt");
        expect(data).toHaveProperty("kit");

        // Validate kits
        if (data.kit && Array.isArray(data.kit)) {
            data.kit.forEach((kit: any) => {
                expect(kit).toHaveProperty("componentName");
                expect(kit).toHaveProperty("componentObj");
                expect(kit).toHaveProperty("componentArr");
                expect(kit).toHaveProperty("position");
            });
        }
    });

    it("should return 404 when the page with the specified ID does not exist", async () => {
        const response = await request(app)
            .post("/api/cms/getById")
            .set("x-access-token", token)
            .send({ id: "64e0a0f4d09f9c0000000000" }); // Non-existent ID

        expect(response.status).toBe(404);
    });
});
