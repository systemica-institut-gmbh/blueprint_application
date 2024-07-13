import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import { connectToDatabase } from "@/blueprint/config/databaseConfig";
import { seedAll } from "@/blueprint/config/seederConfig";
import middleware from "api/middleware";
import { router } from "api/routes";

// Load environment variables from .env file
dotenv.config();

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Use the request logger middleware globally
app.use(middleware.loggingMiddleware);

// Apply rate limiter to all /api/ routes
app.use("/api/", middleware.rateLimiterMiddleware);

// CORS configuration
const corsOptions = {
  origin: "*", // Allow all origins
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE", // Allow these HTTP methods
  credentials: true, // Enable passing cookies, authorization headers, etc.
};
app.use(cors(corsOptions));

// Trust proxy setting to handle 'X-Forwarded-For' header correctly
app.set("trust proxy", 1);

// Serve static files from the "public" directory
app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));

// Logging for all incoming requests
app.use("*", (req, res, next) => {
  console.log("blueprint API."); // Log a message for each request
  next(); // Move to the next middleware or route handler
});

// Middleware to validate tokens, excluding specific routes
app.use(
  middleware.authMiddleware([
    "/api/auth/register",
    "/api/auth/login",
    "/api/auth/createPdf",
  ])
);

// Connect to the database
connectToDatabase();

// Run all seeders to populate the database
seedAll();

// Use the routes with the "/api" prefix
app.use("/api", router);

// Start the server and listen on port 4000
app.listen(4000, () => console.log(`Listening on port 4000`));
