import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createTryOnTask = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { userId, modelImage, clothImage, clothType, taskId } = req.body;
    const tryOnTask = await prisma.tryOnTask.create({
      data: {
        userId: Number(userId),
        modelImage,
        clothImage,
        clothType,
        taskId,
        status: "CREATED",
        progress: 0,
      },
    });
    console.log("Response:", tryOnTask);
    res.status(201).json(tryOnTask);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create try-on task" });
  }
};

export const getAllTryOnTasks = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const tryOnTasks = await prisma.tryOnTask.findMany({
      include: {
        user: true,
      },
    });
    console.log("Response:", tryOnTasks);
    res.json(tryOnTasks);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch try-on tasks" });
  }
};

export const getTryOnTask = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const tryOnTask = await prisma.tryOnTask.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        user: true,
      },
    });
    if (!tryOnTask) {
      console.log("Try-on task not found");
      res.status(404).json({ error: "Try-on task not found" });
      return;
    }
    console.log("Response:", tryOnTask);
    res.json(tryOnTask);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch try-on task" });
  }
};

export const getTryOnTaskByTaskId = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const tryOnTask = await prisma.tryOnTask.findUnique({
      where: { taskId: req.params.taskId },
      include: {
        user: true,
      },
    });
    if (!tryOnTask) {
      console.log("Try-on task not found");
      res.status(404).json({ error: "Try-on task not found" });
      return;
    }
    console.log("Response:", tryOnTask);
    res.json(tryOnTask);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch try-on task" });
  }
};

export const getUserTryOnTasks = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const tryOnTasks = await prisma.tryOnTask.findMany({
      where: { userId: Number(req.params.userId) },
      include: {
        user: true,
      },
    });
    console.log("Response:", tryOnTasks);
    res.json(tryOnTasks);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch user try-on tasks" });
  }
};

export const updateTryOnTask = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  console.log("Request Body:", req.body);
  try {
    const { status, progress, downloadUrl, error, startedAt, completedAt } = req.body;
    const tryOnTask = await prisma.tryOnTask.update({
      where: { id: Number(req.params.id) },
      data: {
        status,
        progress,
        downloadUrl,
        error,
        startedAt: startedAt ? new Date(startedAt) : undefined,
        completedAt: completedAt ? new Date(completedAt) : undefined,
      },
    });
    console.log("Response:", tryOnTask);
    res.json(tryOnTask);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to update try-on task" });
  }
};

export const updateTryOnTaskByTaskId = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  console.log("Request Body:", req.body);
  try {
    const { status, progress, downloadUrl, error, startedAt, completedAt } = req.body;
    const tryOnTask = await prisma.tryOnTask.update({
      where: { taskId: req.params.taskId },
      data: {
        status,
        progress,
        downloadUrl,
        error,
        startedAt: startedAt ? new Date(startedAt) : undefined,
        completedAt: completedAt ? new Date(completedAt) : undefined,
      },
    });
    console.log("Response:", tryOnTask);
    res.json(tryOnTask);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to update try-on task" });
  }
};

export const deleteTryOnTask = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.tryOnTask.delete({ where: { id: Number(req.params.id) } });
    console.log("Try-on task deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete try-on task" });
  }
};
