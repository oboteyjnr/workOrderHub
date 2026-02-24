// src/routes/workorders.routes.js
// ------------------------------------------------------
// Protected API routes for WorkOrderHub.
// All routes here require API key authentication.
// Includes CRUD operations and CSV bulk upload.
// ------------------------------------------------------

import { Router } from "express";
import multer from "multer";
import csvParser from "csv-parser";

import { workOrdersController } from "../controllers/workorders.controller.js";
import { AppError } from "../utils/errors.util.js";
import { ERROR_CODES } from "../utils/constants.js";

const router = Router();

// ------------------------------------------------------
// CSV Upload Setup (multer for file handling)
// ------------------------------------------------------
const upload = multer({ storage: multer.memoryStorage() });

// Middleware to validate file type is CSV
function validateCsvFileType(req, res, next) {
  if (!req.file) {
    return next();
  }

  const contentType = req.file.mimetype;
  const filename = req.file.originalname;

  // Allow common CSV MIME types and CSV file extension
  const isValidCSV =
    contentType === "text/csv" ||
    contentType === "application/csv" ||
    contentType === "text/plain" ||
    contentType === "application/octet-stream" ||
    filename.endsWith(".csv");

  if (!isValidCSV) {
    return next(
      new AppError(
        ERROR_CODES.UNSUPPORTED_MEDIA_TYPE,
        `Invalid file type: ${contentType}. Expected CSV file.`,
        415
      )
    );
  }

  next();
}

// Middleware to parse CSV file into req.csvRows
function parseCsv(req, res, next) {
  if (!req.file) {
    req.csvRows = [];
    return next();
  }

  const rows = [];
  const stream = req.file.buffer;

  // Convert buffer to stream
  const Readable = require("stream").Readable;
  const readable = new Readable();
  readable.push(stream);
  readable.push(null);

  readable
    .pipe(csvParser())
    .on("data", (row) => rows.push(row))
    .on("end", () => {
      req.csvRows = rows;
      next();
    })
    .on("error", (err) => next(err));
}

// ------------------------------------------------------
// CRUD Routes
// ------------------------------------------------------

// Create Work Order
router.post("/", workOrdersController.createWorkOrder);

// CSV Bulk Upload (MUST come before /:id routes to prevent matching)
router.post(
  "/data-transfer",
  upload.single("file"),        // Accept single file
  validateCsvFileType,          // Validate file is CSV (returns 415 if not)
  parseCsv,                     // Convert CSV → req.csvRows
  workOrdersController.bulkUpload
);

// Get All Work Orders (with filters and pagination)
router.get("/", workOrdersController.getAllWorkOrders);

// Get Work Order by ID
router.get("/:id", workOrdersController.getWorkOrderById);

// Update Work Order (fields only)
router.put("/:id", workOrdersController.updateWorkOrder);

// Status Transition
router.patch("/:id/status", workOrdersController.transitionStatus);

// Delete Work Order
router.delete("/:id", workOrdersController.deleteWorkOrder);

export default router;