import { Router } from "express";
import { router as blueprintRoutes } from "@blueprint/tasks/api/routes/index";

const router: Router = Router();

router.use(blueprintRoutes);

export { router };
