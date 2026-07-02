import orderController from "../controllers/order.controllers.js";
import cloudinary from "../utils/uploadimageColudnary.js";

import Order from "../models/order.model.js";
import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import Product from "../models/product.model.js";

async function createOrderController(req, res) {
  try {
    const User = await User.findById(req.body.userId);
    if (!User) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    const { userId, products, shippingAddressId, paymentinfo, totalAmount } =
      req.body;
    if (
      !userId ||
      !products ||
      !shippingAddressId ||
      !paymentinfo ||
      !totalAmount
    ) {
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }

    const Products = await Product.find({
      _id: { $in: products.map((p) => p.product) },
    });
    if (Products.length !== products.length) {
      return res
        .status(404)
        .json({ message: "One or more products not found", success: false });
    }
  } catch (error) {
    return res
      .status(500)
      .json({
        message: "Internal server error",
        error: error.message,
        success: false,
      });
  }
}
