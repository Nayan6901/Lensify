import { Router } from "express";
import auth from "../middlewear/auth.js";
import adminauth from "../middlewear/admin.js";
import {
  createOrderController,
  getOrdersController,
  getAllOrdersController,
  updateOrderStatusController,
} from "../controllers/order.controllers.js";

const orderRouter = Router();

orderRouter.post("/create", auth, createOrderController);
orderRouter.get("/my-orders", auth, getOrdersController);
orderRouter.get("/all-orders", auth, adminauth, getAllOrdersController);
orderRouter.put(
  "/update-status/:orderId",
  auth,
  adminauth,
  updateOrderStatusController,
);
export default orderRouter;
