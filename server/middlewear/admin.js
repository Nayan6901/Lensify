import userModel from "../model/user.model.js";

const adminauth = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.userId);
    if (user && user.role === "admin") {
      next();
    } else {
      return res.status(403).json({
        message: "not admin",
        success: false,
      });
    }
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
export default adminauth;
