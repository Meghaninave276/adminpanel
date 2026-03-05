import jwt from "jsonwebtoken";
import { usercollection } from "../model/user_model.js";

export const authMiddleware = (req, res, next) => {
  const token = req.cookies.auth_token;

  if (!token) {
    return res
      .status(401)
      .json({ status: false, message: "Please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ status: false, message: "Invalid token" });
  }
};


export const adminMiddleware = async (req, res, next) => {
  try {
    const user = await usercollection.findById(req.user._id);

    if (!user)
      return res.status(404).json({ status: false, message: "User not found" });

    if (user.role !== "admin")
      return res.status(403).json({ status: false, message: "Access denied. Admin only" });

    next();
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};