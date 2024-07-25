import { getAllPagesByType } from "api/controllers/cms/cmsController";
import express from "express";

const router = express.Router();

/* cms Routes */
router.post("/getAllByPageType", getAllPagesByType);

export default router;
