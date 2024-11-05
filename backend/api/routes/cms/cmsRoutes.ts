import {
  checkPageExist,
  deleteById,
  deleteFile,
  getAllPages,
  getAllPagesByType,
  getPageById,
  getPageByUrlTxt,
  save,
  saveFile,
  updateKit,
  updateSettings,
} from "../../../api/controllers/cms/cmsController";
import express from "express";

const router = express.Router();

/* CMS Routes */
router.post("/save", save);
router.get("/getAll", getAllPages);
router.post("/getAllByPageType", getAllPagesByType);
router.post("/getByUrlTxt", getPageByUrlTxt);
router.post("/getById", getPageById);
router.post("/checkPageExist", checkPageExist);
router.post("/updateSettings", updateSettings);
router.post("/updateKit", updateKit);
router.delete("/deleteById", deleteById);
router.post("/saveFile", saveFile);
router.delete("/deleteFile", deleteFile);

export default router;
