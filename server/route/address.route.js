import { Router } from "express";
import {
  addAdressController,
  getAddressController,
  getAddressByIdController,
  updateAddressController,
  deleteAddressController,
  setDefaultAddressController,
} from "../controllers/adress.controller.js";
import auth from "../middlewear/auth.js";

const addressRouter = Router();

// Add new address
addressRouter.post("/add", auth, addAdressController);

// Get all user addresses
addressRouter.get("/", auth, getAddressController);

// Get single address by ID
addressRouter.get("/:id", auth, getAddressByIdController);

// Update address
addressRouter.put("/:id", auth, updateAddressController);

// Delete address
addressRouter.delete("/:id", auth, deleteAddressController);

// Set as default address
addressRouter.put("/:id/default", auth, setDefaultAddressController);

export default addressRouter;
