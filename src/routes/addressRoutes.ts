import { Router } from "express";
import {
  createAddress,
  getAllAddresses,
  getAddress,
  getUserAddresses,
  updateAddress,
  deleteAddress,
} from "../controllers/addressController";

const router = Router();

router.post("/", createAddress);
router.get("/", getAllAddresses);
router.get("/:id", getAddress);
router.get("/user/:userId", getUserAddresses);
router.put("/:id", updateAddress);
router.delete("/:id", deleteAddress);

export default router;
