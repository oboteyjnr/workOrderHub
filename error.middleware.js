// src/middleware/error.middleware.js
// ------------------------------------------------------
// Centralized error handler for WorkOrderHub backend.
// Ensures ALL errors follow the required JSON format:
// {
//   requestId: "...",
//   success: false,
//   error: {
//     code: "...",
//     message: "...",
//     details: []
//   }
// }
// ------------------------------------------------------

import { ERROR_CODES } from "../utils/constants.js";
import { AppError } from "../utils/errors.util.js";

export default function errorHandler(err, req, res, next) {
  console.error("❌ Error:", err);

  // If the error is an AppError, use its fields
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      requestId: req.requestId,
      success: false,
      error: {
        code: err.code,
        message: err.message,
        details: err.details || []
      }
    });
  }

  // Otherwise, it's an unexpected internal error
  return res.status(500).json({
    requestId: req.requestId,
    success: false,
    error: {
      code: ERROR_CODES.INTERNAL_ERROR,
      message: "An unexpected error occurred",
      details: []
    }
  });
}