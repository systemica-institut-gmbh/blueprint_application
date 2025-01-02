import { login } from "__tests__/common/login";
import app from "index";
import request from "supertest";
import { describe, it, expect } from "vitest";

describe("API Integration test for /updateSettings endpoint", () => {
    it("Update settings with valid data", async () => {
        // Login to get the token
        const loginResponse = await login(request);
        const token = loginResponse.body?.data?.token;

        // Use actual database values
        const validCmsId = "676e3cc75c02446d829f066c"; // db saved valid CMS ID
        const validUrlTxt = "another-unique1-Impressum-und-Datenschutz_t10";
        const updateSettingsPayload = {
            id: validCmsId,
            urlTxt: validUrlTxt,
            picture: null,
            indexPage: true,
            structuredData: null,
            metaTitle: "Updated Meta Title",
            metaDesc: "Updated meta description.",
            metaKeywords: ["keyword1", "keyword2"],
            page: "updated Sample Page",
            pageType: 1,
        };

        const response = await request(app)
            .post("/api/cms/updateSettings")
            .set("x-access-token", token)
            .send(updateSettingsPayload);

        // Validate the response
        expect(response.status).toBe(200);
        expect(response.body).toBeDefined();
    }, 1000);

    it("Update settings with invalid CMS ID", async () => {
        // Login to get the token
        const loginResponse = await login(request);
        const token = loginResponse.body?.data?.token;

        // Use an invalid CMS ID
        const invalidCmsId = "invalid-id"; // Nonexistent ID
        const validUrlTxt = "home-page";
        const updateSettingsPayload = {
            id: invalidCmsId,
            urlTxt: validUrlTxt,
            picture: "https://example.com/image.jpg",
            indexPage: true,
            structuredData: '{"@context": "http://schema.org"}',
            metaTitle: "Meta Title",
            metaDesc: "Meta description.",
            metaKeywords: ["keyword1", "keyword2"],
            page: "Home",
            pageType: 1,
        };

        const response = await request(app)
            .post("/api/cms/updateSettings")
            .set("x-access-token", token)
            .send(updateSettingsPayload);

        expect(response.status).toBe(500);
    }, 1000);
});