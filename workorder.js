// types/workorder.js
// Workorder type definitions as comments (JavaScript version)
// These types mirror the backend API contract exactly.

/**
 * @typedef {Object} WorkOrder
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {"FACILITIES" | "IT" | "SECURITY" | "HR"} department
 * @property {"LOW" | "MEDIUM" | "HIGH"} priority
 * @property {"NEW" | "IN_PROGRESS" | "BLOCKED" | "DONE"} status
 * @property {string} requesterName
 * @property {string | null} assignee
 * @property {string} createdAt
 * @property {string} updatedAt
 */

// Export type constants for reference
export const DEPARTMENTS = ["FACILITIES", "IT", "SECURITY", "HR"];
export const PRIORITIES = ["LOW", "MEDIUM", "HIGH"];
export const STATUSES = ["NEW", "IN_PROGRESS", "BLOCKED", "DONE"];
export const STATUS_TRANSITIONS = {
  NEW: ["IN_PROGRESS"],
  IN_PROGRESS: ["BLOCKED", "DONE"],
  BLOCKED: ["IN_PROGRESS"],
  DONE: []
};
