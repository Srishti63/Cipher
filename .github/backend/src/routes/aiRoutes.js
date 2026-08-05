import express from "express";
import { testAI } from "../controller/aiController.js";
import generateFile from "../controller/generateFile.js";



const router = express.Router();

router.post("/test", testAI);
// router.post("/demo", demoAI);
router.post("/generate-file", generateFile);

export default router;