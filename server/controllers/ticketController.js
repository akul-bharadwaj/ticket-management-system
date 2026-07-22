import Ticket from "../models/Ticket.js";

export const createTicket = async (req, res) => {
  try {
    const { title, description, createdBy } = req.body;

    if (
      !title ||
      !description ||
      !createdBy?.name ||
      !createdBy?.email ||
      !createdBy?.phoneNo
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Title, description, requester name, email and phone number are required",
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      createdBy,
      status: "Created",
      history: [
        {
          level: "Requester",
          actor: {
            id: createdBy.email,
            name: createdBy.name,
          },
          action: "Created",
          comment: "Ticket created by requester",
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    console.error("Ticket creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create ticket",
      error: error.message,
    });
  }
};

export const getTicketsByEmployeeLevel = async (req, res) => {
  try {
    const { level } = req.params;

    const employeeQueues = {
      1: ["Created", "Level 1"],
      2: ["Level 2"],
      3: ["Level 3"],
    };

    const allowedStatuses = employeeQueues[level];

    if (!allowedStatuses) {
      return res.status(400).json({
        success: false,
        message: "Employee level must be 1, 2 or 3",
      });
    }

    const tickets = await Ticket.find({
      status: {
        $in: allowedStatuses,
      },
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      employeeLevel: `Level ${level}`,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Ticket listing error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve tickets",
      error: error.message,
    });
  }
};

export const processTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const { employeeLevel, actor, targetStatus, comment = "" } = req.body;

    if (!employeeLevel || !actor?.id || !actor?.name || !targetStatus) {
      return res.status(400).json({
        success: false,
        message:
          "Employee level, actor ID, actor name and target status are required",
      });
    }

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    const workflowRules = {
      1: {
        currentStatuses: ["Created", "Level 1"],
        nextStatuses: ["Level 2", "Resolved"],
      },
      2: {
        currentStatuses: ["Level 2"],
        nextStatuses: ["Level 3", "Resolved"],
      },
      3: {
        currentStatuses: ["Level 3"],
        nextStatuses: ["Resolved"],
      },
    };

    const rule = workflowRules[employeeLevel];

    if (!rule) {
      return res.status(400).json({
        success: false,
        message: "Employee level must be 1, 2 or 3",
      });
    }

    if (!rule.currentStatuses.includes(ticket.status)) {
      return res.status(403).json({
        success: false,
        message: `A Level ${employeeLevel} employee cannot process a ticket with status "${ticket.status}"`,
      });
    }

    if (!rule.nextStatuses.includes(targetStatus)) {
      return res.status(400).json({
        success: false,
        message: `Level ${employeeLevel} can move this ticket only to: ${rule.nextStatuses.join(
          " or "
        )}`,
      });
    }

    ticket.status = targetStatus;

    ticket.history.push({
      level: `Level ${employeeLevel}`,
      actor: {
        id: actor.id,
        name: actor.name,
      },
      action: targetStatus === "Resolved" ? "Resolved" : "Processed",
      comment,
    });

    await ticket.save();

    return res.status(200).json({
      success: true,
      message:
        targetStatus === "Resolved"
          ? "Ticket resolved successfully"
          : `Ticket moved to ${targetStatus}`,
      ticket,
    });
  } catch (error) {
    console.error("Ticket processing error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to process ticket",
      error: error.message,
    });
  }
};

export const closeTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const { requesterEmail, comment = "" } = req.body;

    if (!requesterEmail) {
      return res.status(400).json({
        success: false,
        message: "Requester email is required",
      });
    }

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    if (ticket.status !== "Resolved") {
      return res.status(400).json({
        success: false,
        message: `Only resolved tickets can be closed. Current status: ${ticket.status}`,
      });
    }

    if (
      ticket.createdBy.email.toLowerCase() !== requesterEmail.toLowerCase()
    ) {
      return res.status(403).json({
        success: false,
        message: "Only the original requester can confirm ticket closure",
      });
    }

    ticket.status = "Closed";

    ticket.history.push({
      level: "Requester",
      actor: {
        id: ticket.createdBy.email,
        name: ticket.createdBy.name,
      },
      action: "Closed",
      comment: comment || "Closure confirmed by requester",
    });

    await ticket.save();

    return res.status(200).json({
      success: true,
      message: "Ticket closed successfully",
      ticket,
    });
  } catch (error) {
    console.error("Ticket closure error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to close ticket",
      error: error.message,
    });
  }
};

export const getTicketsByRequester = async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Requester email is required",
      });
    }

    const tickets = await Ticket.find({
      "createdBy.email": email.toLowerCase(),
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      requesterEmail: email,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Requester ticket listing error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve requester tickets",
      error: error.message,
    });
  }
};