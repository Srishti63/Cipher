import express from "express"
import { authMiddleware } from "../middleware/authmiddlware.js"
import { completeSubtask, createTask, deleteSubtask, deleteTask, getTasks } from "../controller/dashboardController.js"
const router = express.Router()

router.use(authMiddleware)

router.get("/", getTasks)
router.post("/createTask" , createTask)
router.delete("/deleteTask/:id", deleteTask)
router.delete("/deleteSubtask/:id", deleteSubtask)
router.put("/completeSubtask/:id",completeSubtask)

export default router