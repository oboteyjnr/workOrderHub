// src/controllers/workorders.controller.js
// ------------------------------------------------------
// Controller layer for WorkOrderHub.
// Handles HTTP requests and delegates to the service layer.
// Ensures all responses use standardized success format.
// ------------------------------------------------------

import { workOrdersService } from "../services/workorders.service.js";
import { sendSuccess } from "../utils/response.util.js";

// ------------------------------------------------------
// Create Work Order
// ------------------------------------------------------
async function createWorkOrder(req, res, next) {
  try {
    const result = workOrdersService.createWorkOrder(req.body);
    return sendSuccess(res, req.requestId, result, 201);
  } catch (err) {
    next(err);
  }
}

// ------------------------------------------------------
// Get All Work Orders (with filters and pagination)
// ------------------------------------------------------
async function getAllWorkOrders(req, res, next) {
  try {
    const filters = {
      department: req.query.department,
      status: req.query.status,
      priority: req.query.priority
    };

    const pagination = {
      skip: parseInt(req.query.skip) || 0,
      limit: parseInt(req.query.limit) || 10
    };

    const result = workOrdersService.getAllWorkOrders(filters, pagination);
    return sendSuccess(res, req.requestId, result);
  } catch (err) {
    next(err);
  }
}

// ------------------------------------------------------
// Get Work Order by ID
// ------------------------------------------------------
async function getWorkOrderById(req, res, next) {
  try {
    const result = workOrdersService.getWorkOrderById(req.params.id);
    return sendSuccess(res, req.requestId, result);
  } catch (err) {
    next(err);
  }
}

// ------------------------------------------------------
// Update Work Order (fields only)
// ------------------------------------------------------
async function updateWorkOrder(req, res, next) {
  try {
    const result = workOrdersService.updateWorkOrder(req.params.id, req.body);
    return sendSuccess(res, req.requestId, result);
  } catch (err) {
    next(err);
  }
}

// ------------------------------------------------------
// Workflow Transition
// ------------------------------------------------------
async function transitionStatus(req, res, next) {
  try {
    const { status } = req.body;
    const result = workOrdersService.transitionStatus(req.params.id, status);
    return sendSuccess(res, req.requestId, result);
  } catch (err) {
    next(err);
  }
}

// ------------------------------------------------------
// Delete Work Order
// ------------------------------------------------------
async function deleteWorkOrder(req, res, next) {
  try {
    workOrdersService.deleteWorkOrder(req.params.id);
    return sendSuccess(res, req.requestId, { deleted: true });
  } catch (err) {
    next(err);
  }
}

// ------------------------------------------------------
// CSV Bulk Upload
// ------------------------------------------------------
async function bulkUpload(req, res, next) {
  try {
    // CSV rows are already parsed by multer or CSV parser (coming in routes)
    const rows = req.csvRows;

    const result = workOrdersService.bulkUpload(rows);
    return sendSuccess(res, req.requestId, result);
  } catch (err) {
    next(err);
  }
}

export const workOrdersController = {
  createWorkOrder,
  getAllWorkOrders,
  getWorkOrderById,
  updateWorkOrder,
  transitionStatus,
  deleteWorkOrder,
  bulkUpload
};