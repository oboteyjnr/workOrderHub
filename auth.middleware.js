// src/middleware/auth.middleware.js
// ------------------------------------------------------
// API key authentication middleware.
// Protects all /api/workorders routes.
// Required by the lab specification.
// ------------------------------------------------------

import { AppError } from "../utils/errors.util.js";
import { ERROR_CODES } from "../utils/constants.js";

export default function auth(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  // API key missing
  if (!apiKey) {
    return next(
      new AppError(
        ERROR_CODES.UNAUTHORIZED,
        "Missing API key",
        401
      )
    );
  }

  // API key invalid
  if (apiKey !== process.env.API_KEY) {
    return next(
      new AppError(
        ERROR_CODES.UNAUTHORIZED,
        "Invalid API key",
        401
      )
    );
  }

  // Authenticated
  next();
}