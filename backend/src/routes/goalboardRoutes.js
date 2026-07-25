import express from "express"
import { authMiddleware } from "../middleware/authmiddlware.js"
import { createGoal, deleteGoal, getGoals, updateGoalDec, updateGoalInc } from "../controller/goalboardController.js"

const router = express.Router()

router.use(authMiddleware);

router.get("/", getGoals);
router.post("/", createGoal);
router.put("/incGoal/:id", updateGoalInc);
router.put("/decGoal/:id", updateGoalDec);
router.delete("/:id", deleteGoal);

export default router