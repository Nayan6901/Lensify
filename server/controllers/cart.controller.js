import cartModel from "../model/cart.model.js";
import productModel from "../model/product.model.js";

export async function addToCartController(req, res) {
  try {
    const userId = req.userId;
    const items = req.body.items;

    if (!items || !items.length) {
      return res.status(400).json({
        success: false,
        message: "Items are required",
      });
    }

    const product = items[0].product;
    const quantity = Number(items[0].quantity);

    if (!userId || !product || !quantity) {
      return res.status(400).json({
        success: false,
        message: "User ID, Product ID and Quantity are required",
      });
    }

    const productDetails = await productModel.findById(product);
    if (!productDetails) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let existingCart = await cartModel.findOne({ user: userId });
    if (!existingCart) {
      existingCart = await cartModel.create({
        user: userId,
        items: [],
        totalPrice: 0,
      });
    }

    const existingItem = existingCart.items.find(
      (item) => item.product.toString() === product.toString(),
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      existingCart.items.push({ product, quantity });
    }

    let totalPrice = 0;
    for (const item of existingCart.items) {
      const prodDetails = await productModel.findById(item.product);
      if (prodDetails) {
        totalPrice += prodDetails.currentPrice * item.quantity;
      }
    }

    existingCart.totalPrice = totalPrice;
    await existingCart.save();

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      cart: existingCart,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

export async function getCartController(req, res) {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const cart = await cartModel
      .findOne({ user: userId })
      .populate("items.product");

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    return res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

export async function updateItemQuantity(req, res) {
  try {
    const userId = req.userId;
    const productId = req.params.productId;
    const quantity = Number(req.body.quantity);

    if (!userId || !productId || !quantity) {
      return res.status(400).json({
        message: "User ID, Product ID and Quantity are required",
        success: false,
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        message: "Quantity must be greater than zero",
        success: false,
      });
    }

    const cart = await cartModel.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }

    const item = cart.items.find(
      (cartItem) => cartItem.product.toString() === productId.toString(),
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
        success: false,
      });
    }

    item.quantity = quantity;

    let totalPrice = 0;
    for (const cartItem of cart.items) {
      const product = await productModel.findById(cartItem.product);
      if (product) {
        totalPrice += product.currentPrice * cartItem.quantity;
      }
    }

    cart.totalPrice = totalPrice;
    await cart.save();

    return res.status(200).json({
      message: "Cart item quantity updated successfully",
      success: true,
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

export async function deleteItemFromCart(req, res) {
  try {
    const userId = req.userId;
    const productId = req.params.productId;

    if (!userId || !productId) {
      return res.status(400).json({
        message: "User ID and Product ID are required",
        success: false,
      });
    }

    const cart = await cartModel.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId.toString(),
    );

    let totalPrice = 0;
    for (const item of cart.items) {
      const product = await productModel.findById(item.product);
      if (product) {
        totalPrice += product.currentPrice * item.quantity;
      }
    }

    cart.totalPrice = totalPrice;
    await cart.save();

    return res.status(200).json({
      message: "Item removed from cart",
      success: true,
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

export async function clearCartController(req, res) {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const cart = await cartModel.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
}
