import { Router } from "express";
import { webhookRoutes } from "@blueprint/tasks/api/routes/webhookRoutes";

const router: Router = Router();

router.use(webhookRoutes);

export { router };
