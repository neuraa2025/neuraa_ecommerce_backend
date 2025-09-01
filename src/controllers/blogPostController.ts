import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createBlogPost = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { title, content, authorId } = req.body;
    const blogPost = await prisma.blogPost.create({
      data: { title, content, authorId },
    });
    console.log("Response:", blogPost);
    res.status(201).json(blogPost);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create blog post" });
  }
};

export const getAllBlogPosts = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const blogPosts = await prisma.blogPost.findMany();
    console.log("Response:", blogPosts);
    res.json(blogPosts);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch blog posts" });
  }
};

export const getBlogPost = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const blogPost = await prisma.blogPost.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!blogPost) {
      console.log("Blog post not found");
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    console.log("Response:", blogPost);
    res.json(blogPost);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch blog post" });
  }
};

export const deleteBlogPost = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.blogPost.delete({ where: { id: Number(req.params.id) } });
    console.log("Blog post deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete blog post" });
  }
};
