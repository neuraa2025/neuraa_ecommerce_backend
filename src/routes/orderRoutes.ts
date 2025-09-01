import { Router } from "express";
import {
  createOrder,
  getAllOrders,
  getOrder,
  deleteOrder,
} from "../controllers/orderController";

const router = Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.get("/:id", getOrder);
router.delete("/:id", deleteOrder);

export default router;
