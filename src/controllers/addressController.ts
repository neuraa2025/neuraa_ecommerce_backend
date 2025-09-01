import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createAddress = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { userId, phone, addressLine1, addressLine2, pincode, state, country, addressType, isDefault } = req.body;
    const address = await prisma.address.create({
      data: {
        userId: Number(userId),
        phone,
        addressLine1,
        addressLine2,
        pincode,
        state,
        country,
        addressType: addressType || "BILLING",
        isDefault: isDefault || false,
      },
    });
    console.log("Response:", address);
    res.status(201).json(address);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create address" });
  }
};

export const getAllAddresses = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const addresses = await prisma.address.findMany({
      include: {
        user: true,
      },
    });
    console.log("Response:", addresses);
    res.json(addresses);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch addresses" });
  }
};

export const getAddress = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const address = await prisma.address.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        user: true,
      },
    });
    if (!address) {
      console.log("Address not found");
      res.status(404).json({ error: "Address not found" });
      return;
    }
    console.log("Response:", address);
    res.json(address);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch address" });
  }
};

export const getUserAddresses = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const addresses = await prisma.address.findMany({
      where: { userId: Number(req.params.userId) },
      include: {
        user: true,
      },
    });
    console.log("Response:", addresses);
    res.json(addresses);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch user addresses" });
  }
};

export const updateAddress = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  console.log("Request Body:", req.body);
  try {
    const { phone, addressLine1, addressLine2, pincode, state, country, addressType, isDefault } = req.body;
    const address = await prisma.address.update({
      where: { id: Number(req.params.id) },
      data: {
        phone,
        addressLine1,
        addressLine2,
        pincode,
        state,
        country,
        addressType,
        isDefault,
      },
    });
    console.log("Response:", address);
    res.json(address);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to update address" });
  }
};

export const deleteAddress = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.address.delete({ where: { id: Number(req.params.id) } });
    console.log("Address deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete address" });
  }
};
