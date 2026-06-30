import { Router } from "express";
import {
  getallProductController,
  getProductByIdController,
} from "../controllers/product.controllers.js";

const productRouter = Router();

// Public product viewing routes
productRouter.get("/allproducts", getallProductController);
productRouter.get("/:id", getProductByIdController);

export default productRouter;
