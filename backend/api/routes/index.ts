import express from "express";
import { router as blueprintRoutes } from "@blueprint/backend/api/routes/index";
import { router as taskSchedulerRoutes } from "../../../blueprint/tasks/api/routes/index";
import pdfRoutes from "./pdf/pdfRoutes";

/**
 * Creates an Express router and mounts PDF-related routes under the "/auth" path.
 * @remarks
 * This router is intended for handling PDF-related functionalities.
 */
const router = express.Router();

// Mount routes from blueprint submodule
router.use(blueprintRoutes);
router.use(taskSchedulerRoutes);

// Mount PDF-related routes under the "/auth" path
router.use("/auth", pdfRoutes);

// Export the router configured with merged routes
export { router };
