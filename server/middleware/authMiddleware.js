import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authorizationHeader = req.headers.authorization;

    if (
      !authorizationHeader ||
      !authorizationHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
    }

    const token = authorizationHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
    }

    const decodedToken = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decodedToken.userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "The user associated with this token no longer exists",
      });
    }

    // Makes the authenticated user available to later middleware/controllers.
    req.user = user;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Authentication token has expired",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid authentication token",
    });
  }
};

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You are not authorised to access this resource",
      });
    }

    next();
  };
};

export const authorizeEmployeeLevel = (req, res, next) => {
  const requestedLevel = Number(req.params.level);

  if (req.user.role !== "employee") {
    return res.status(403).json({
      success: false,
      message: "Employee access is required",
    });
  }

  if (req.user.employeeLevel !== requestedLevel) {
    return res.status(403).json({
      success: false,
      message: `You may access only the Level ${req.user.employeeLevel} queue`,
    });
  }

  next();
};

export const optionalAuth = async (req, res, next) => {
  try {
    const authorizationHeader = req.headers.authorization;

    if (
      !authorizationHeader ||
      !authorizationHeader.startsWith("Bearer ")
    ) {
      req.user = null;
      return next();
    }

    const token = authorizationHeader.split(" ")[1];

    const decodedToken = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decodedToken.userId);

    req.user = user || null;

    return next();
  } catch {
    // An invalid or expired token should not block access to general help.
    req.user = null;
    return next();
  }
};