import {
  checkPageExist,
  deleteById,
  deleteFile,
  getAllPages,
  getAllPagesByType,
  getPageByUrlTxt,
  getPageById,
  save,
  saveFile,
  updateKit,
  updateSettings,
} from "api/controllers/cms/cmsController";
import express from "express";

const router = express.Router();

/* cms Routes */
router.post("/getAllByPageType", getAllPagesByType);
router.post("/checkPageExist", checkPageExist);
router.post("/updateSettings", updateSettings);
router.post("/updateKit", updateKit);
router.post("/save", save);
router.get("/getAll", getAllPages);
router.delete("/deleteById", deleteById);
router.post("/getById", getPageById);
router.post("/getByUrlTxt", getPageByUrlTxt);

router.post("/saveFile", saveFile);
router.delete("/deleteFile", deleteFile);

export default router;
