import { Router } from "express";
import {
  createUser,
  getAllUsers,
  getUser,
  getUserByUserId,
  deleteUser,
} from "../controllers/userController";

const router = Router();

router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUser);
router.get("/userId/:userId", getUserByUserId);
router.delete("/:id", deleteUser);

export default router;
