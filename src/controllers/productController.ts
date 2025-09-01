import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import path from "path";
import { saveBase64Image, deleteImage } from "../utils/imageUtils";

const prisma = new PrismaClient();

export const createProduct = async (req: Request, res: Response) => {
  console.log("Request Body:", req.body);
  try {
    const { productId, name, description, price, image, brandId, gender, clothingType, stock } = req.body;

    let imageUrl = "";
    if (image && image.startsWith("data:image/")) {
      imageUrl = saveBase64Image(image, "products");
      const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;
      imageUrl = `${baseUrl}${imageUrl}`;
    }

    // Check if brand exists if provided
    if (brandId) {
      const brandExists = await prisma.brand.findUnique({
        where: { id: parseInt(brandId) },
      });
      if (!brandExists) {
        res.status(400).json({ error: "Brand does not exist" });
        return;
      }
    }

    // Build data object only with present fields
    const data: any = {
      productId,
      name,
      description,
      price: parseFloat(price),
      image: imageUrl,
      gender: gender || "UNISEX",
      clothingType: clothingType || "UPPER",
      stock: stock ? parseInt(stock) : 0,
    };
    if (brandId) data.brandId = parseInt(brandId);
    
    const product = await prisma.product.create({
      data,
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });

    console.log("Response:", product);
    res.status(201).json(product);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  console.log("Request:", req.method, req.url);
  console.log("Query params:", req.query);
  try {
    const { gender, clothingType, brandId } = req.query;
    
    // Build filter object
    const where: any = {};
    
    if (gender) {
      where.gender = gender;
    }
    
    if (clothingType) {
      where.clothingType = clothingType;
    }
    
    if (brandId) {
      where.brandId = parseInt(brandId as string);
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });
    console.log("Response:", products);
    res.json(products);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

export const getProduct = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const product = await prisma.product.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });
    if (!product) {
      console.log("Product not found");
      res.status(404).json({ error: "Product not found" });
      return;
    }
    console.log("Response:", product);
    res.json(product);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch product" });
  }
};

export const getProductByProductId = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const product = await prisma.product.findUnique({
      where: { productId: req.params.productId },
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });
    if (!product) {
      console.log("Product not found");
      res.status(404).json({ error: "Product not found" });
      return;
    }
    console.log("Response:", product);
    res.json(product);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch product" });
  }
};

export const getProductsByGender = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const { gender } = req.params;
    const products = await prisma.product.findMany({
      where: { gender: gender as any },
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });
    console.log("Response:", products);
    res.json(products);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch products by gender" });
  }
};

export const getProductsByClothingType = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const { clothingType } = req.params;
    const products = await prisma.product.findMany({
      where: { clothingType: clothingType as any },
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });
    console.log("Response:", products);
    res.json(products);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch products by clothing type" });
  }
};

export const getProductsByGenderAndClothingType = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const { gender, clothingType } = req.params;
    const products = await prisma.product.findMany({
      where: { 
        gender: gender as any,
        clothingType: clothingType as any 
      },
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });
    console.log("Response:", products);
    res.json(products);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to fetch products by gender and clothing type" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  console.log("Request Body:", req.body);
  try {
    const { name, description, price, image, brandId, gender, clothingType, stock } = req.body;
    const productId = Number(req.params.id);

    let imageUrl = "";
    if (image && image.startsWith("data:image/")) {
      const existingProduct = await prisma.product.findUnique({
        where: { id: productId },
      });
      if (existingProduct && existingProduct.image) {
        const oldImagePath = existingProduct.image.replace(
          `${req.protocol}://${req.get("host")}`,
          ""
        );
        deleteImage(oldImagePath);
      }
      imageUrl = saveBase64Image(image, "products");
      imageUrl = `${req.protocol}://${req.get("host")}${imageUrl}`;
    }

    const updateData: any = {
      name,
      description,
      price: parseFloat(price),
      brandId: brandId ? parseInt(brandId) : undefined,
      gender,
      clothingType,
      stock: stock ? parseInt(stock) : undefined,
    };
    if (imageUrl) {
      updateData.image = imageUrl;
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: updateData,
      include: {
        brand: true,
        orderItems: true,
        reviews: true,
      },
    });

    console.log("Response:", product);
    res.json(product);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to update product" });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  console.log("Request Params:", req.params);
  try {
    const product = await prisma.product.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (product && product.image) {
      const imagePath = product.image.replace(
        `${req.protocol}://${req.get("host")}`,
        ""
      );
      deleteImage(imagePath);
    }
    await prisma.product.delete({ where: { id: Number(req.params.id) } });
    console.log("Product deleted");
    res.status(204).end();
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ error: "Failed to delete product" });
  }
};
