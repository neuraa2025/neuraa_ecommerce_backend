import { Router } from "express";
import {
  createReview,
  getAllReviews,
  getReview,
  deleteReview,
} from "../controllers/reviewController";

const router = Router();

router.post("/", createReview);
router.get("/", getAllReviews);
router.get("/:id", getReview);
router.delete("/:id", deleteReview);

export default router;
