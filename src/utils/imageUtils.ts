import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

export const saveBase64Image = (
  base64String: string,
  folder: string = "products"
): string => {
  try {
    const base64Data = base64String.replace(/^data:image\/[a-z]+;base64,/, "");
    const fileName = `${uuidv4()}.jpg`;
    const uploadDir = path.join(__dirname, "../../uploads", folder);
    const filePath = path.join(uploadDir, fileName);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    fs.writeFileSync(filePath, base64Data, "base64");
    return `/uploads/${folder}/${fileName}`;
  } catch (error) {
    throw new Error("Failed to save image");
  }
};

export const deleteImage = (imagePath: string): void => {
  try {
    const fullPath = path.join(__dirname, "../../", imagePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  } catch (error) {
    console.error("Failed to delete image:", error);
  }
};
