import { Router } from "express";
import {
  createTryOnTask,
  getAllTryOnTasks,
  getTryOnTask,
  getTryOnTaskByTaskId,
  getUserTryOnTasks,
  updateTryOnTask,
  updateTryOnTaskByTaskId,
  deleteTryOnTask,
} from "../controllers/tryOnTaskController";

const router = Router();

router.post("/", createTryOnTask);
router.get("/", getAllTryOnTasks);
router.get("/:id", getTryOnTask);
router.get("/task/:taskId", getTryOnTaskByTaskId);
router.get("/user/:userId", getUserTryOnTasks);
router.put("/:id", updateTryOnTask);
router.put("/task/:taskId", updateTryOnTaskByTaskId);
router.delete("/:id", deleteTryOnTask);

export default router;
