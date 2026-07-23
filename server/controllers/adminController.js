import User from "../models/User.js";

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  employeeLevel: user.employeeLevel,
  createdAt: user.createdAt,
});

export const createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      employeeLevel,
    } = req.body;

    if (!name?.trim() || !email?.trim() || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password and role are required",
      });
    }

    if (!["requester", "employee"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Role must be requester or employee",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters",
      });
    }

    if (
      role === "employee" &&
      ![1, 2, 3].includes(Number(employeeLevel))
    ) {
      return res.status(400).json({
        success: false,
        message: "Employee level must be 1, 2 or 3",
      });
    }

    const normalisedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalisedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account already exists with this email",
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalisedEmail,
      password,
      role,
      employeeLevel:
        role === "employee" ? Number(employeeLevel) : null,
    });

    return res.status(201).json({
      success: true,
      message: `${
        role === "employee" ? "Employee" : "Requester"
      } account created successfully`,
      user: formatUser(user),
    });
  } catch (error) {
    console.error("Admin user creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create user account",
      error: error.message,
    });
  }
};