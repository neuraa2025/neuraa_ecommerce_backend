import { Router } from "express";
import {
  createProduct,
  getAllProducts,
  getProduct,
  getProductByProductId,
  getProductsByGender,
  getProductsByClothingType,
  getProductsByGenderAndClothingType,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";

const router = Router();

router.post("/", createProduct);
router.get("/", getAllProducts);
router.get("/gender/:gender", getProductsByGender);
router.get("/clothing-type/:clothingType", getProductsByClothingType);
router.get("/gender/:gender/clothing-type/:clothingType", getProductsByGenderAndClothingType);
router.get("/productId/:productId", getProductByProductId);
router.get("/:id", getProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
