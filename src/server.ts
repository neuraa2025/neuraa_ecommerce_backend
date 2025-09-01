import express from "express";
import cors from "cors";
import path from "path";
import userRoutes from "./routes/userRoutes";
import productRoutes from "./routes/productRoutes";
import brandRoutes from "./routes/brandRoutes";
import orderRoutes from "./routes/orderRoutes";
import orderItemRoutes from "./routes/orderItemRoutes";
import reviewRoutes from "./routes/reviewRoutes";
import blogPostRoutes from "./routes/blogPostRoutes";
import addressRoutes from "./routes/addressRoutes";
import tryOnTaskRoutes from "./routes/tryOnTaskRoutes";

const app = express();
app.use(
  cors({
    origin: "*", // Allow all origins, or specify your frontend URL for more security
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/", (req, res) => {
  res.send("Ecommerce Try-On Backend API");
});

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/order-items", orderItemRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/blog-posts", blogPostRoutes);
app.use("/api/addresses", addressRoutes);
app.use("/api/try-on-tasks", tryOnTaskRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
