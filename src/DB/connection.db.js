import mongoose from "mongoose";
import { DB_URI } from "../config.js";

export const connectDB = async () => {
    try {
        await mongoose.connect(DB_URI);

        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};