import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createOrder = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { orderId, userId, status, total, shippingAddressId, billingAddressId, shippingMethod, shippingCost, trackingNumber } = req.body;
    const order = await prisma.order.create({
      data: { 
        orderId, 
        userId, 
        status: status || "PENDING", 
        total: parseFloat(total),
        shippingAddressId: shippingAddressId ? parseInt(shippingAddressId) : undefined,
        billingAddressId: billingAddressId ? parseInt(billingAddressId) : undefined,
        shippingMethod,
        shippingCost: shippingCost ? parseFloat(shippingCost) : undefined,
        trackingNumber,
      },
    });
    console.log("Response:", order);
    res.status(201).json(order);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create order" });
  }
};

export const getAllOrders = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: true,
        orderItems: {
          include: {
            product: true,
          },
        },
        shippingAddress: true,
        billingAddress: true,
      },
    });
    console.log("Response:", orders);
    res.json(orders);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const order = await prisma.order.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        user: true,
        orderItems: {
          include: {
            product: true,
          },
        },
        shippingAddress: true,
        billingAddress: true,
      },
    });
    if (!order) {
      console.log("Order not found");
      res.status(404).json({ error: "Order not found" });
      return;
    }
    console.log("Response:", order);
    res.json(order);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch order" });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.order.delete({ where: { id: Number(req.params.id) } });
    console.log("Order deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete order" });
  }
};
