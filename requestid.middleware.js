// src/middleware/requestId.middleware.js
// ------------------------------------------------------
// Attaches a unique requestId to every incoming request.
// Required for standardized responses and traceability.
// ------------------------------------------------------

import crypto from "crypto";

export default function requestId(req, res, next) {
  // Generate a UUID for this request
  req.requestId = crypto.randomUUID();

  // Continue to next middleware
  next();
}