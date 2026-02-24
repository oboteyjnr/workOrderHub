// src/middleware/notfound.middleware.js
// ------------------------------------------------------
// Handles unknown routes.
// Always returns a standardized NOT_FOUND error.
// ------------------------------------------------------

import { AppError } from "../utils/errors.util.js";
import { ERROR_CODES } from "../utils/constants.js";

export default function notFound(req, res, next) {
  next(
    new AppError(
      ERROR_CODES.NOT_FOUND,
      `Route not found: ${req.originalUrl}`,
      404
    )
  );
}