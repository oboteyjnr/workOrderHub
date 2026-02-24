// src/utils/errors.util.js
// ------------------------------------------------------
// Custom AppError class for WorkOrderHub backend.
// All business logic errors MUST use this class.
// Ensures standardized error structure for:
//   - Validation errors
//   - Workflow errors
//   - CSV upload errors
//   - Unauthorized access
//   - Not found errors
// ------------------------------------------------------

export class AppError extends Error {
  constructor(code, message, statusCode = 400, details = []) {
    super(message);

    this.code = code;               // Required error code (e.g., VALIDATION_ERROR)
    this.statusCode = statusCode;   // HTTP status code
    this.details = details;         // Optional array of detailed messages

    // Maintain proper stack trace (V8 engines)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}