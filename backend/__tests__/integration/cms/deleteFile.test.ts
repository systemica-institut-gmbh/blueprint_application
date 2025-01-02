import request from "supertest";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import app from "index";
import fs from "fs/promises";
import path from "path";
import { login } from "__tests__/common/login";

let token: string;
const testFolderPath = path.join(__dirname, "..", "testFiles");
const testFileName = "testFile.txt";
const testFilePath = path.join(testFolderPath, testFileName);

beforeAll(async () => {
    // Ensure the test folder exists
    await fs.mkdir(testFolderPath, { recursive: true });
    // Create a mock file for testing
    await fs.writeFile(testFilePath, "This is a test file.And this is test content for the test file.");
    // Login to get the token
    const loginResponse = await login(request);
    token = loginResponse.body?.data?.token;
});

describe("Describing /api/cms/deleteFile endpoint", () => {
    it("should delete the mock file successfully using the /api/cms/deleteFile endpoint", async () => {

        // Wait 2 seconds to visualize the created file
        // await new Promise((resolve) => setTimeout(resolve, 2000));

        const response = await request(app)
            .delete("/api/cms/deleteFile")
            .set("x-access-token", token)
            .send({
                filename: testFileName,
                filePath: "test",
            });

        // Wait 2 seconds to visualize the file deletion
        // await new Promise((resolve) => setTimeout(resolve, 2000));

        expect(response.status).toBe(200);
    });
});

afterAll(async () => {
    // Clean up the test folder after all tests
    await fs.rm(testFolderPath, { recursive: true, force: true });
});
