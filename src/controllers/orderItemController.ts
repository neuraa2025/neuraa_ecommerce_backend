import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createOrderItem = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { orderId, productId, quantity, price } = req.body;
    const orderItem = await prisma.orderItem.create({
      data: { orderId, productId, quantity, price },
    });
    console.log("Response:", orderItem);
    res.status(201).json(orderItem);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create order item" });
  }
};

export const getAllOrderItems = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const orderItems = await prisma.orderItem.findMany();
    console.log("Response:", orderItems);
    res.json(orderItems);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch order items" });
  }
};

export const getOrderItem = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const orderItem = await prisma.orderItem.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!orderItem) {
      console.log("Order item not found");
      res.status(404).json({ error: "Order item not found" });
      return;
    }
    console.log("Response:", orderItem);
    res.json(orderItem);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch order item" });
  }
};

export const deleteOrderItem = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.orderItem.delete({ where: { id: Number(req.params.id) } });
    console.log("Order item deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete order item" });
  }
};
