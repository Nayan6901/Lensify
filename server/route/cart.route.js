import { Router } from "express";
import {
  addToCartController,
  getCartController,
  updateItemQuantity,
  deleteItemFromCart,
  clearCartController,
} from "../controllers/cart.controller.js";
import auth from "../middlewear/auth.js";

const cartRouter = Router();

// Add product to cart
cartRouter.post("/add", auth, addToCartController);

// Get user's cart
cartRouter.get("/get", auth, getCartController);

// Update product quantity in cart
cartRouter.put("/update/:productId", auth, updateItemQuantity);

// Remove product from cart
cartRouter.delete("/delete/:productId", auth, deleteItemFromCart);

// Clear entire cart
cartRouter.delete("/clear", auth, clearCartController);

export default cartRouter;
