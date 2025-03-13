import request from "supertest";
import { describe, it, expect, beforeAll } from "vitest";
import app from "index";
import { login } from "__tests__/common/login";
import Cms from "@blueprint/backend/api/models/cmsModel";
import CmsKit from "@blueprint/backend/api/models/cmskitModel";

describe("deleteById Controller", () => {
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

    it("should delete a page by ID and its associated kits", async () => {
        const response = await request(app)
            .delete("/api/cms/deleteById")
            .set("x-access-token", token)
            .send({ id: existingPageId });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Seite erfolgreich gelöscht");

        // Verify associated kits are deleted
        const kits = await CmsKit.find({ cmsId: existingPageId });
        expect(kits.length).toBe(0);

        // Verify the page is marked as deleted in the database
        const updatedPage = await Cms.findById(existingPageId).lean();
        if (Array.isArray(updatedPage)) {
            expect(updatedPage.length).toBe(0);
        } else {
            expect(updatedPage?.isDeleted).toBe(1);
        }
    });

    it("should return 404 if the page with the specified ID does not exist", async () => {
        const response = await request(app)
            .delete("/api/cms/deleteById")
            .set("x-access-token", token)
            .send({ id: "64e0a0f4d09f9c0000000000" }); // Non-existent ID

        expect(response.status).toBe(404);
    });
});