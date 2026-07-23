import express from "express";
import { createUser } from "../controllers/adminController.js";
import {
  authorizeRoles,
  protect,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/users",
  protect,
  authorizeRoles("admin"),
  createUser
);

export default router;