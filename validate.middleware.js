// src/middleware/validate.middleware.js
// ------------------------------------------------------
// Generic request body validation middleware.
// Accepts a schema function that returns:
//   { success: true, data }
//   OR
//   { success: false, errors: [...] }
//
// If validation fails, throws a standardized AppError.
// ------------------------------------------------------

import { AppError } from "../utils/errors.util.js";
import { ERROR_CODES } from "../utils/constants.js";

export default function validate(schemaFn) {
  return (req, res, next) => {
    const result = schemaFn(req.body);

    // Validation passed
    if (result.success) {
      req.validatedBody = result.data; // attach validated data
      return next();
    }

    // Validation failed
    throw new AppError(
      ERROR_CODES.VALIDATION_ERROR,
      "Validation failed",
      400,
      result.errors || []
    );
  };
}