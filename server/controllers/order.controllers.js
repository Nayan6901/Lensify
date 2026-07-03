import Order from "../model/order.model.js";
import User from "../model/user.model.js";
import Address from "../model/address.model.js";
import Product from "../model/product.model.js";
import cartModel from "../model/cart.model.js";

export async function createOrderController(req, res) {
  try {
    const userId = req.userId;
    const { products, shippingAddressId, paymentinfo } = req.body;

    if (!userId || !shippingAddressId || !paymentinfo) {
      return res.status(400).json({
        message:
          "User, products, shipping address and payment info are required",
        success: false,
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }

    const address = await Address.findById(shippingAddressId);
    if (!address) {
      return res
        .status(404)
        .json({ message: "Shipping address not found", success: false });
    }

    const cart = await cartModel
      .findOne({ user: userId })
      .populate("items.product");

    const checkoutProducts =
      products && products.length
        ? products
        : cart?.items?.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
            price: item.product.currentPrice,
          })) || [];

    if (!checkoutProducts.length) {
      return res.status(400).json({
        message: "No products found for checkout",
        success: false,
      });
    }

    const productIds = checkoutProducts.map((item) => item.product);
    const foundProducts = await Product.find({ _id: { $in: productIds } });

    if (foundProducts.length !== productIds.length) {
      return res.status(404).json({
        message: "One or more products not found",
        success: false,
      });
    }

    const orderProducts = checkoutProducts.map((item) => {
      const matchedProduct = foundProducts.find(
        (product) => product._id.toString() === item.product.toString(),
      );

      return {
        product: item.product,
        quantity: Number(item.quantity) || 1,
        price: Number(item.price ?? matchedProduct?.currentPrice ?? 0),
      };
    });

    const totalAmount = orderProducts.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const order = await Order.create({
      user: userId,
      products: orderProducts,
      shippingAddress: shippingAddressId,
      paymentinfo,
      totalAmount,
    });

    if (cart) {
      cart.items = [];
      cart.totalPrice = 0;
      await cart.save();
    }

    return res.status(201).json({
      message: "Order created successfully",
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

export async function getOrdersController(req, res) {
  try {
    const userId = req.userId;
    const orders = await Order.find({ user: userId })
      .populate("products.product")
      .populate("shippingAddress");
    return res.status(200).json({
      message: "Orders fetched successfully",
      success: true,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

export async function getAllOrdersController(req, res) {
  try {
    const orders = await Order.find()

      .populate("user")
      .populate("products.product")
      .populate("shippingAddress");
    return res.status(200).json({
      message: "All orders fetched successfully",
      success: true,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}
export async function updateOrderStatusController(req, res) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        message: "Status is required",
        success: false,
      });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        message: "Order not found",
        success: false,
      });
    }

    order.orderstatus = status;
    await order.save();
    return res.status(200).json({
      message: "Order status updated successfully",
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}
