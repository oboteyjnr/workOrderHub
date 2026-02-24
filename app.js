// src/app.js
// ------------------------------------------------------
// Main Express application for WorkOrderHub backend.
// Responsibilities:
//   - Initialize Express
//   - Register global middleware
//   - Register routes
//   - Register 404 handler
//   - Register centralized error handler
// ------------------------------------------------------

import express from "express";
import cors from "cors";

// Global middleware
import requestId from "./middleware/requestId.middleware.js";
import auth from "./middleware/auth.middleware.js";
import notFound from "./middleware/notfound.middleware.js";
import errorHandler from "./middleware/error.middleware.js";

// Routes
import indexRoutes from "./routes/index.routes.js";
import workorderRoutes from "./routes/workorders.routes.js";

const app = express();

// ------------------------------------------------------
// 1. Global Middleware
// ------------------------------------------------------

// Enable CORS for frontend access
app.use(cors());

// Generate a unique requestId for every request
app.use(requestId);

// Parse JSON bodies
app.use(express.json());

// API key authentication for protected routes
// NOTE: We apply this AFTER public routes like /health
//       and BEFORE protected routes like /api/workorders
// ------------------------------------------------------

// Public routes (no API key required)
app.use("/", indexRoutes);

// Protected routes (API key required)
app.use("/api/workorders", auth, workorderRoutes);

// ------------------------------------------------------
// 2. 404 Handler (Route Not Found)
// ------------------------------------------------------
app.use(notFound);

// ------------------------------------------------------
// 3. Centralized Error Handler
// ------------------------------------------------------
app.use(errorHandler);

export default app;