import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error(
        "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required"
      );
    }

    if (password.length < 6) {
      throw new Error(
        "ADMIN_PASSWORD must contain at least 6 characters"
      );
    }

    await connectDB();

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log(`Admin already exists: ${email}`);
      return;
    }

    await User.create({
      name,
      email,
      password,
      role: "admin",
      employeeLevel: null,
    });

    console.log(`Admin created successfully: ${email}`);
  } catch (error) {
    console.error(`Admin seeding failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

await seedAdmin();