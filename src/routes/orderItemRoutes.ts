import { Router } from "express";
import {
  createOrderItem,
  getAllOrderItems,
  getOrderItem,
  deleteOrderItem,
} from "../controllers/orderItemController";

const router = Router();

router.post("/", createOrderItem);
router.get("/", getAllOrderItems);
router.get("/:id", getOrderItem);
router.delete("/:id", deleteOrderItem);

export default router;
