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
} from "api/controllers/cms/cmsController";
import express from "express";

const router = express.Router();

/* CMS Routes */
router.post("/save", save);//l
router.get("/getAll", getAllPages);
router.post("/getAllByPageType", getAllPagesByType);
router.post("/getByUrlTxt", getPageByUrlTxt);
router.post("/getById", getPageById);
router.post("/checkPageExist", checkPageExist);
router.post("/updateSettings", updateSettings);//l
router.post("/updateKit", updateKit);//l
router.delete("/deleteById", deleteById);
router.post("/saveFile", saveFile);//l
router.delete("/deleteFile", deleteFile);//l

export default router;
