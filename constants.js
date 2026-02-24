// src/utils/constants.js
// ------------------------------------------------------
// Centralized constants for WorkOrderHub backend.
// Includes:
//   - Error codes required by the lab specification
//   - Allowed departments, priorities, and statuses
// ------------------------------------------------------

export const ERROR_CODES = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  UNAUTHORIZED: "UNAUTHORIZED",
  NOT_FOUND: "NOT_FOUND",
  CONFLICT: "CONFLICT",
  PAYLOAD_TOO_LARGE: "PAYLOAD_TOO_LARGE",
  UNSUPPORTED_MEDIA_TYPE: "UNSUPPORTED_MEDIA_TYPE",
  INTERNAL_ERROR: "INTERNAL_ERROR"
};

// Allowed departments
export const DEPARTMENTS = ["FACILITIES", "IT", "SECURITY", "HR"];

// Allowed priorities
export const PRIORITIES = ["LOW", "MEDIUM", "HIGH"];

// Allowed statuses
export const STATUSES = ["NEW", "IN_PROGRESS", "BLOCKED", "DONE"];

// Workflow transitions (TPS flow control)
export const STATUS_TRANSITIONS = {
  NEW: ["IN_PROGRESS"],
  IN_PROGRESS: ["BLOCKED", "DONE"],
  BLOCKED: ["IN_PROGRESS"],
  DONE: [] // Terminal state
};