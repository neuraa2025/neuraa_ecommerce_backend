import { Router } from "express";
import {
  createBrand,
  getAllBrands,
  getBrand,
  deleteBrand,
} from "../controllers/brandController";

const router = Router();

router.post("/", createBrand);
router.get("/", getAllBrands);
router.get("/:id", getBrand);
router.delete("/:id", deleteBrand);

export default router;
