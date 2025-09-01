import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createUser = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { userId, name, email, role } = req.body;
    const user = await prisma.user.create({
      data: { userId, name, email, role: role || "user" },
    });
    console.log("Response:", user);
    res.status(201).json(user);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create user" });
  }
};

export const getAllUsers = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const users = await prisma.user.findMany({
      include: {
        orders: true,
        reviews: true,
        tryOnTasks: true,
        blogPosts: true,
        addresses: true,
      },
    });
    console.log("Response:", users);
    res.json(users);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

export const getUser = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        orders: true,
        reviews: true,
        tryOnTasks: true,
        blogPosts: true,
        addresses: true,
      },
    });
    if (!user) {
      console.log("User not found");
      res.status(404).json({ error: "User not found" });
      return;
    }
    console.log("Response:", user);
    res.json(user);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

export const getUserByUserId = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const user = await prisma.user.findUnique({
      where: { userId: req.params.userId },
      include: {
        orders: true,
        reviews: true,
        tryOnTasks: true,
        blogPosts: true,
        addresses: true,
      },
    });
    if (!user) {
      console.log("User not found");
      res.status(404).json({ error: "User not found" });
      return;
    }
    console.log("Response:", user);
    res.json(user);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.user.delete({ where: { id: Number(req.params.id) } });
    console.log("User deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete user" });
  }
};
