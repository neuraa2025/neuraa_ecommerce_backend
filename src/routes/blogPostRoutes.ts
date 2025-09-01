import { Router } from "express";
import {
  createBlogPost,
  getAllBlogPosts,
  getBlogPost,
  deleteBlogPost,
} from "../controllers/blogPostController";

const router = Router();

router.post("/", createBlogPost);
router.get("/", getAllBlogPosts);
router.get("/:id", getBlogPost);
router.delete("/:id", deleteBlogPost);

export default router;
