import dotenv from "dotenv";
import connectDB from "./db/index.js";
dotenv.config();

// import mongoose from "mongoose";
// import { DB_NAME } from "./constants.js";
// import express from "express";

// const app = express();

// (async () => {
//   try {
//     const mongoURI = process.env.MONGODB_URI;

//     if (!mongoURI) {
//       throw new Error("MONGODB_URI is missing from .env");
//     }

//     await mongoose.connect(`${mongoURI}/${DB_NAME}`);

//     console.log("MongoDB connected successfully");

//     app.listen(process.env.PORT || 8000, () => {
//       console.log(`App is running on port ${process.env.PORT || 8000}`);
//     });
//   } catch (error) {
//     console.error("Database connection failed:", error.message);
//     process.exit(1);
//   }
// })();

connectDB();
