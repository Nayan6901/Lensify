import { Router } from "express";
import {
  createProductController,
  updateProductController,
  deleteProductController,
} from "../controllers/product.controllers.js";
import auth from "../middlewear/auth.js";
import adminauth from "../middlewear/admin.js";
import upload from "../middlewear/multers.js";

const adminRouter = Router();

// Admin product management routes
// Create product
adminRouter.post(
  "/products/add",
  auth,
  adminauth,
  upload.array("images", 5),
  createProductController
);

// Update product
adminRouter.put(
  "/products/:id",
  auth,
  adminauth,
  upload.array("images", 5),
  updateProductController
);

// Delete product
adminRouter.delete(
  "/products/:id",
  auth,
  adminauth,
  deleteProductController
);

export default adminRouter;
