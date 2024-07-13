import express from "express";
import pdfRoutes from "./pdf/pdfRoutes";

/**
 * Creates an Express router and mounts PDF-related routes under the "/auth" path.
 * @remarks
 * This router is intended for handling PDF-related functionalities.
 */

const router = express.Router();

/* Will change it later as we already integrated in frontend */
router.use("/auth", pdfRoutes);

// Export the router configured with mounted PDF routes
export { router };
