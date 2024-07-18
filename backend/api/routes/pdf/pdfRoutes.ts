import { createPDF } from "api/controllers/pdf/pdfController";
import express from "express";

/**
 * Creates an Express router and defines routes related to PDF functionalities.
 * @remarks
 * This router handles PDF-related operations, such as creating PDFs.
 */

const router = express.Router();

/* PDF Routes */

/**
 * POST /api/auth/createPdf - Endpoint to create a new PDF.
 * @name POST /api/auth/createPdf
 * @function
 * @memberof module:routers/pdfRoutes~router
 * @inner
 * @param {string} path - Express path
 * @param {RequestHandler[]} middleware - Express middleware
 * @param {RequestHandler} middleware.handler - Handler function for route
 */
router.post("/createPdf", createPDF);

// Export the router configured with PDF routes
export default router;
