import express from "express";
import {
  createTicket,
  getTicketsByEmployeeLevel,
  getTicketsByRequester,
  processTicket,
  closeTicket,
} from "../controllers/ticketController.js";

const router = express.Router();

router.get("/employee/:level", getTicketsByEmployeeLevel);
router.get("/requester/:email", getTicketsByRequester);
router.post("/", createTicket);
router.patch("/:id/process", processTicket);
router.patch("/:id/close", closeTicket);

export default router;