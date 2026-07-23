import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const employees = [
  {
    name: "Level 1 Employee",
    email: "level1@ticketflow.com",
    employeeLevel: 1,
  },
  {
    name: "Level 2 Employee",
    email: "level2@ticketflow.com",
    employeeLevel: 2,
  },
  {
    name: "Level 3 Employee",
    email: "level3@ticketflow.com",
    employeeLevel: 3,
  },
];

const seedEmployees = async () => {
  try {
    const password = process.env.EMPLOYEE_SEED_PASSWORD;

    if (!password || password.length < 6) {
      throw new Error(
        "EMPLOYEE_SEED_PASSWORD must contain at least 6 characters"
      );
    }

    await connectDB();

    for (const employee of employees) {
      const existingUser = await User.findOne({
        email: employee.email,
      });

      if (existingUser) {
        console.log(`Skipped existing user: ${employee.email}`);
        continue;
      }

      await User.create({
        ...employee,
        password,
        role: "employee",
      });

      console.log(`Created Level ${employee.employeeLevel} employee`);
    }

    console.log("Employee seeding completed");
  } catch (error) {
    console.error(`Employee seeding failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

await seedEmployees();