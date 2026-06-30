import addressmodel from "../model/address.model.js";

async function addAdressController(req, res) {
  try {
    const userId = req.userId;
    const {
      name,
      mobile,
      adress,
      city,
      state,
      country,
      pincode,
      landmark,
      isDefault,
    } = req.body;

    if (
      !name ||
      !mobile ||
      !adress ||
      !city ||
      !state ||
      !country ||
      !pincode ||
      !landmark
    ) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
        error: "Missing required fields",
      });
    }
    const newAddress = await adressmodel.create({
      user: userId,
      name,
      mobile,
      address: adress, // Note: body says 'adress', model expects 'address'
      city,
      state,
      country,
      pincode,
      landmark,
      isDefault: isDefault || false,
    });

    return res.status(201).json({
      message: "Address added successfully",
      success: true,
      data: newAddress,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

async function getAddressController(req, res) {
  try {
    const userId = req.userId;
    const addresses = await adressmodel.find({ user: userId });

    if (!addresses || addresses.length === 0) {
      return res.status(404).json({
        message: "No addresses found",
        success: false,
        error: "No address found for the user",
      });
    }

    return res.status(200).json({
      message: "Adress fetched successfully",
      success: true,
      data: addresses,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

async function getAddressByIdController(req, res) {
  try {
    const addressId = req.params.id;
    if (!addressId) {
      return res.status(400).json({
        message: "Address ID is required",
        success: false,
      });
    }

    const address = await addressmodel.findById(addressId);

    // ✅ CHECK EXISTS FIRST
    if (!address) {
      return res.status(404).json({
        message: "Address not found",
        success: false,
        error: "No address found with the provided ID",
      });
    }

    // ✅ THEN CHECK OWNERSHIP
    if (address.user.toString() !== req.userId) {
      return res.status(403).json({
        message: "Unauthorized - This is not your address",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Address fetched successfully",
      success: true,
      data: address,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

async function updateAddressController(req, res) {
  try {
    const addressId = req.params.id;
    const newData = req.body;
    if (!addressId) {
      return res.status(400).json({
        message: "Address ID is required",
        success: false,
      });
    }
    const address = await addressmodel.findById(addressId);
    if (!address) {
      return res.status(404).json({
        message: "Address not found",
        success: false,
      });
    }
    if (address.user.toString() !== req.userId) {
      return res.status(403).json({
        message: "Unauthorized",
        success: false,
      });
    }
    const updatedAddress = await addressmodel.findByIdAndUpdate(
      addressId,
      newData,
      { new: true },
    );
    return res.status(200).json({
      message: "Address updated successfully",
      success: true,
      data: updatedAddress,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

async function deleteAddressController(req, res) {
  try {
    const addressId = req.params.id;

    if (!addressId) {
      return res.status(400).json({
        message: "Address ID is required",
        success: false,
      });
    }

    const address = await addressmodel.findById(addressId);

    // Check if exists FIRST
    if (!address) {
      return res.status(404).json({
        message: "Address not found",
        success: false,
      });
    }

    // Then check ownership
    if (address.user.toString() !== req.userId) {
      return res.status(403).json({
        message: "Unauthorized",
        success: false,
      });
    }

    // Then delete
    await addressmodel.findByIdAndDelete(addressId);

    return res.status(200).json({
      message: "Address deleted successfully",
      success: true,
      data: address,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

async function setDefaultAddressController(req, res) {
  try {
    const addressId = req.params.id;
    if (!addressId) {
      return res.status(400).json({
        message: "Address ID is required",
        success: false,
      });
    }

    const address = await addressmodel.findById(addressId);

    // Check exists
    if (!address) {
      return res.status(404).json({
        message: "Address not found",
        success: false,
      });
    }

    // Check ownership
    if (address.user.toString() !== req.userId) {
      return res.status(403).json({
        message: "Unauthorized",
        success: false,
      });
    }

    // Remove default from ALL user's addresses
    await addressmodel.updateMany({ user: req.userId }, { isDefault: false });

    // Set THIS as default

    const setDefaultAddress = await addressmodel.findByIdAndUpdate(
      addressId,
      { isDefault: true },
      { new: true },
    );

    if (!setDefaultAddress) {
      return res.status(404).json({
        message: "Address not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Address set as default successfully",
      success: true,
      data: setDefaultAddress,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

export {
  addAdressController,
  getAddressController,
  getAddressByIdController,
  updateAddressController,
  deleteAddressController,
  setDefaultAddressController,
};
