import cors from "cors";
import express, { request } from "express";
import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import morgan from "morgan";
import helmet from "helmet";
import connectDB from "./config/connectDB.js";
import userRouter from "./route/user.route.js";
import axios from "axios";
import productRouter from "./route/product.route.js";
import categoryRouter from "./route/category.route.js";
import subcategoryRouter from "./route/subcategory.route.js";
import cartRouter from "./route/cart.route.js";
import adminRouter from "./route/admin.route.js";
import addressRouter from "./route/address.route.js";
import orderRouter from "./route/order.route.js";

const app = express();
app.use(
  cors({
    credentials: true,
    origin: process.env.FRONTEND_URL,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan());
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  }),
);
const PORT = process.env.PORT || 8000;

app.get("/", (request, response) => {
  //response from server
  response.json({
    message: "Hello from Lensify server",
    PORT: PORT,
  });
});
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
app.use("/api/user", userRouter);
app.use("/api/products", productRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/subcategories", subcategoryRouter);
app.use("/api/cart", cartRouter);
app.use("/api/admin", adminRouter);
app.use("/api/address", addressRouter);
app.use("/api/orders", orderRouter);
