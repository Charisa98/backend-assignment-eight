import jwt from "jsonwebtoken";
import * as blacklistService from "../services/blacklist.service.js";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next(new Error("Authorization header missing"));
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(new Error("Token missing"));
  }

  try {
    await blacklistService.cleanupExpiredToken();

    const blackListToken = await blacklistService.isBlacklisted(token);
    if (blackListToken) {
      return res.status(401).json({
        success: false,
        message: "Token has been invalidated",
      });
    }

    const SECRET = process.env.JWT_SECRET;
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    next(new Error("Invalid or Expired Token"));
  }
};

export default authMiddleware;
