// import request from "supertest";
// import path from "path";
// import fs from "fs/promises";
// import { describe, it, expect, beforeAll, afterAll } from "vitest";
// import app from "index";
// import { login } from "__tests__/utils/login";

// let token: string;
// beforeAll(async () => {
//     // Login to get the token
//     const loginResponse = await login(request);
//     token = loginResponse.body?.data?.token;
// });


// describe("Describing api/cms/saveFile endpoint", () => {
//     const testDir = path.join(__dirname, "testFiles");

//     afterAll(async () => {
//         // Remove the test directory
//         await fs.rm(testDir, { recursive: true, force: true });
//     });


//     it("should save the file successfully", async () => {
//         const testFilePath = path.join(testDir, "testFile.txt");

//         // Ensure the directory exists
//         await fs.mkdir(testDir, { recursive: true });

//         // Create a temporary test file
//         await fs.writeFile(testFilePath, "This is a test file for saveFile API.");

//         const response = await request(app)
//             .post("/api/cms/saveFile")
//             .attach("file", testFilePath)
//             .timeout(10000);

//         // Assert response
//         expect(response.status).toBe(200);

//         // Assert file is saved
//         const savedFilePath = path.join(testDir, response.body.data);
//         const fileExists = await fs
//             .access(savedFilePath)
//             .then(() => true)
//             .catch(() => false);
//         expect(fileExists).toBe(true);

//         // Cleanup: Remove the saved file
//         await fs.unlink(savedFilePath);
//     });


//     // it("should return an error if no file is provided", async () => {
//     //     const response = await request(app).post("/saveFile");

//     //     expect(response.status).toBe(400);
//     // });


//     // it("should handle file upload errors", async () => {
//     //     const response = await request(app)
//     //         .post("/saveFile")
//     //         .attach("file", __dirname); // Invalid file (directory)

//     //     expect(response.status).toBe(500);
//     // });

// });
