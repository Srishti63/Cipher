import express from "express"
import { authMiddleware } from "../middleware/authmiddlware.js"
import { createMood, deleteMood, getMoodItems } from "../controller/moodboardController.js"

const router = express.Router()

router.use(authMiddleware)

router.get("/",getMoodItems)
router.post("/createMood", createMood)
router.delete("/deleteMood/:id", deleteMood)

export default router