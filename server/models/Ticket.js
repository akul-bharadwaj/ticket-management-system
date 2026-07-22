import mongoose from "mongoose";

const { Schema, model } = mongoose;

// Requester details stored inside each ticket
const requesterSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phoneNo: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  }
);

// Employee details stored in ticket history
const actorSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  }
);

// One entry for every action performed on the ticket
const historySchema = new Schema(
  {
    level: {
      type: String,
      required: true,
    },
    actor: {
      type: actorSchema,
      required: true,
    },
    action: {
      type: String,
      required: true,
      enum: ["Created", "Processed", "Resolved", "Closed"],
    },
    comment: {
      type: String,
      default: "",
      trim: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  }
);

const ticketSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    createdBy: {
      type: requesterSchema,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Created",
        "Level 1",
        "Level 2",
        "Level 3",
        "Resolved",
        "Closed",
      ],
      default: "Created",
    },

    history: {
      type: [historySchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Ticket = model("Ticket", ticketSchema);

export default Ticket;