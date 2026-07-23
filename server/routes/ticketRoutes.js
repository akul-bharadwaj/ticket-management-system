import express from "express";
import {
  createTicket,
  getTicketsByEmployeeLevel,
  getTicketsByRequester,
  processTicket,
  closeTicket,
} from "../controllers/ticketController.js";
import {
  authorizeEmployeeLevel,
  authorizeRoles,
  protect,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/employee/:level",
  protect,
  authorizeRoles("employee"),
  authorizeEmployeeLevel,
  getTicketsByEmployeeLevel
);
router.get(
  "/requester/me",
  protect,
  authorizeRoles("requester"),
  getTicketsByRequester
);
router.post(
  "/",
  protect,
  authorizeRoles("requester"),
  createTicket
);
router.patch(
  "/:id/process",
  protect,
  authorizeRoles("employee"),
  processTicket
);
router.patch(
  "/:id/close",
  protect,
  authorizeRoles("requester"),
  closeTicket
);

export default router;