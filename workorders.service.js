// src/services/workorders.service.js
// ------------------------------------------------------
// Business logic for WorkOrderHub.
// Handles:
//   - Creation
//   - Updates
//   - Workflow transitions
//   - Filtering
//   - Deletion
//   - CSV bulk upload validation
// ------------------------------------------------------

import { workOrdersStore } from "../data/workorders.store.js";
import {
  DEPARTMENTS,
  PRIORITIES,
  STATUSES,
  STATUS_TRANSITIONS,
  ERROR_CODES
} from "../utils/constants.js";
import { AppError } from "../utils/errors.util.js";

// ------------------------------------------------------
// Helper: Validate base fields for create/update
// ------------------------------------------------------
function validateWorkOrderFields(data) {
  const errors = [];

  if (!data.title || data.title.trim() === "") {
    errors.push("Title is required");
  }

  if (!data.description || data.description.trim() === "") {
    errors.push("Description is required");
  }

  if (!DEPARTMENTS.includes(data.department)) {
    errors.push(`Invalid department: ${data.department}`);
  }

  if (!PRIORITIES.includes(data.priority)) {
    errors.push(`Invalid priority: ${data.priority}`);
  }

  if (!data.requesterName || data.requesterName.trim() === "") {
    errors.push("Requester name is required");
  }

  return errors;
}

// ------------------------------------------------------
// Create Work Order
// ------------------------------------------------------
function createWorkOrder(data) {
  const errors = validateWorkOrderFields(data);

  if (errors.length > 0) {
    throw new AppError(
      ERROR_CODES.VALIDATION_ERROR,
      "Invalid work order data",
      400,
      errors
    );
  }

  return workOrdersStore.create(data);
}

// ------------------------------------------------------
// Get All Work Orders (with filters and pagination)
// ------------------------------------------------------
function getAllWorkOrders(filters, pagination = {}) {
  return workOrdersStore.findAll(filters, pagination);
}

// ------------------------------------------------------
// Get Work Order by ID
// ------------------------------------------------------
function getWorkOrderById(id) {
  const wo = workOrdersStore.findById(id);

  if (!wo) {
    throw new AppError(
      ERROR_CODES.NOT_FOUND,
      `Work order not found: ${id}`,
      404
    );
  }

  return wo;
}

// ------------------------------------------------------
// Update Work Order (fields only, not status)
// ------------------------------------------------------
function updateWorkOrder(id, updates) {
  const existing = getWorkOrderById(id);

  const errors = validateWorkOrderFields({
    ...existing,
    ...updates
  });

  if (errors.length > 0) {
    throw new AppError(
      ERROR_CODES.VALIDATION_ERROR,
      "Invalid update data",
      400,
      errors
    );
  }

  return workOrdersStore.update(id, updates);
}

// ------------------------------------------------------
// Workflow Transition
// ------------------------------------------------------
function transitionStatus(id, newStatus) {
  const wo = getWorkOrderById(id);

  if (!STATUSES.includes(newStatus)) {
    throw new AppError(
      ERROR_CODES.VALIDATION_ERROR,
      `Invalid status: ${newStatus}`,
      400
    );
  }

  const allowed = STATUS_TRANSITIONS[wo.status];

  if (!allowed.includes(newStatus)) {
    throw new AppError(
      ERROR_CODES.CONFLICT,
      `Invalid transition: ${wo.status} → ${newStatus}`,
      409,
      [`Allowed transitions: ${allowed.join(", ")}`]
    );
  }

  return workOrdersStore.update(id, { status: newStatus });
}

// ------------------------------------------------------
// Delete Work Order
// ------------------------------------------------------
function deleteWorkOrder(id) {
  const exists = getWorkOrderById(id);

  const success = workOrdersStore.delete(id);

  if (!success) {
    throw new AppError(
      ERROR_CODES.INTERNAL_ERROR,
      "Failed to delete work order",
      500
    );
  }

  return true;
}

// ------------------------------------------------------
// CSV Bulk Upload
// ------------------------------------------------------
function bulkUpload(rows) {
  const errors = [];
  const validRows = [];

  rows.forEach((row, index) => {
    const rowErrors = validateWorkOrderFields(row);

    if (rowErrors.length > 0) {
      errors.push({
        row: index + 1,
        message: rowErrors.join("; ")
      });
    } else {
      validRows.push(row);
    }
  });

  // Insert only valid rows
  const inserted = workOrdersStore.bulkInsert(validRows);

  return {
    total: rows.length,
    accepted: inserted.length,
    rejected: errors.length,
    errors
  };
}

export const workOrdersService = {
  createWorkOrder,
  getAllWorkOrders,
  getWorkOrderById,
  updateWorkOrder,
  transitionStatus,
  deleteWorkOrder,
  bulkUpload
};