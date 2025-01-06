import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "index";
import { login } from "__tests__/common/login";

describe("getPageByUrlTxt Controller", () => {
    it("should retrieve a CMS page by its URL text along with associated kits", async () => {
        const response = await login(request);
        const token = response.body?.data?.token;

        const payload = {
            urlTxt: "Impressum-und-Datenschutz",
        };

        const getPageByUrlTxtResponse = await request(app)
            .post("/api/cms/getByUrlTxt")
            .set("x-access-token", token)
            .send(payload);

        expect(getPageByUrlTxtResponse.status).toBe(200);
        const message = getPageByUrlTxtResponse.body?.message;
        expect(message).toBe("Daten erfolgreich abgerufen");
        const { data } = getPageByUrlTxtResponse.body;

        // validations when data is found
        if (message === "Daten erfolgreich abgerufen") {
            expect(data).toHaveProperty("_id");
            expect(data).toHaveProperty("page");
            expect(data).toHaveProperty("urlTxt");
            expect(data).toHaveProperty("pageType");
            expect(data).toHaveProperty("kit");
            expect(Array.isArray(data.kit)).toBe(true);
            // Validate the structure of kits
            (data.kit as Array<{ componentName: string; componentObj: object; componentArr: object[]; position: number }>).forEach((kit) => {
                expect(kit).toHaveProperty("componentName");
                expect(kit).toHaveProperty("componentObj");
                expect(kit).toHaveProperty("componentArr");
                expect(kit).toHaveProperty("position");
            });
        } else {
            // When data is not found
            expect(data).toEqual({});
        }
    });
});
