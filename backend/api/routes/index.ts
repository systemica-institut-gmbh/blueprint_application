import express from "express";
import { router as blueprintRoutes } from "@blueprint/backend/api/routes";

/**
 * Creates an Express router and mounts PDF-related routes under the "/auth" path.
 * @remarks
 * This router is intended for handling PDF-related functionalities.
 */
const router = express.Router();

// Mount routes from blueprint submodule
router.use(blueprintRoutes);
<<<<<<< HEAD
=======

router.use(taskSchedulerRoutes);
>>>>>>> ff71614171edd9258f2146278aa76175c155886a

// Export the router configured with merged routes
export { router };
