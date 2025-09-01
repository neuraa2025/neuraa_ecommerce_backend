import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createBrand = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { brandId, name, logo } = req.body;
    const brand = await prisma.brand.create({ 
      data: { 
        brandId, 
        name, 
        logo 
      } 
    });
    console.log("Response:", brand);
    res.status(201).json(brand);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create brand" });
  }
};

export const getAllBrands = async (_req: Request, res: Response) => {
  console.log("Request:", _req.method, _req.url);
  try {
    const brands = await prisma.brand.findMany({
      include: {
        products: true,
      },
    });
    console.log("Response:", brands);
    res.json(brands);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch brands" });
  }
};

export const getBrand = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const brand = await prisma.brand.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        products: true,
      },
    });
    if (!brand) {
      console.log("Brand not found");
      res.status(404).json({ error: "Brand not found" });
      return;
    }
    console.log("Response:", brand);
    res.json(brand);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch brand" });
  }
};

export const deleteBrand = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    await prisma.brand.delete({ where: { id: Number(req.params.id) } });
    console.log("Brand deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete brand" });
  }
};
