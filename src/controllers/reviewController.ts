import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createReview = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { productId, userId, rating, comment } = req.body;
    const review = await prisma.review.create({
      data: { productId, userId, rating, comment },
    });
    console.log("Response:", review);
    res.status(201).json(review);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create review" });
  }
};

export const getAllReviews = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const reviews = await prisma.review.findMany();
    console.log("Response:", reviews);
    res.json(reviews);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export const getReview = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const review = await prisma.review.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!review) {
      console.log("Review not found");
      res.status(404).json({ error: "Review not found" });
      return;
    }
    console.log("Response:", review);
    res.json(review);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch review" });
  }
};

export const deleteReview = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.review.delete({ where: { id: Number(req.params.id) } });
    console.log("Review deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete review" });
  }
};
