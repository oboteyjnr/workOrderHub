// server.js
// ------------------------------------------------------
// Entry point for the WorkOrderHub backend.
// Loads environment variables, initializes the Express app,
// and starts listening on the configured port.
// ------------------------------------------------------

import dotenv from "dotenv";
dotenv.config(); // Load .env variables (API_KEY, PORT, etc.)

import app from "./src/app.js"; // Import the main Express application

// Default to port 4000 if not provided
const PORT = process.env.PORT || 4000;

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 WorkOrderHub backend running on port ${PORT}`);
});