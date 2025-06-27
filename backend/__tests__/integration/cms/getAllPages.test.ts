import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../../../index";
import { login } from "../../common/login";

describe("getAllPages Controller", () => {
  it("should retrieve all CMS pages with pagination, type filtering, and search query", async () => {
    const response = await login(request);
    const token = response.body?.data?.token;

    const queryParams = {
      page: 1,
      limit: 10,
      type: "1,2",
      search: "Impressum",
    };

    const getAllResponse = await request(app)
      .get("/api/cms/getAll")
      .set("x-access-token", token)
      .query(queryParams);

    expect(getAllResponse.status).toBe(200);
    expect(getAllResponse.body).toHaveProperty("data");
    expect(getAllResponse.body.data).toHaveProperty("list");
    expect(getAllResponse.body.data).toHaveProperty("totalCount");
    expect(Array.isArray(getAllResponse.body.data.list)).toBe(true);
  });
});
