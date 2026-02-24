// src/routes/index.routes.js
// ------------------------------------------------------
// Public routes for WorkOrderHub backend.
// These routes DO NOT require API key authentication.
// ------------------------------------------------------

import { Router } from "express";
import { sendSuccess } from "../utils/response.util.js";

const router = Router();

// ------------------------------------------------------
// Health Check Endpoint
// ------------------------------------------------------
router.get("/health", (req, res) => {
  return sendSuccess(res, req.requestId, {
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

export default router;