// src/utils/response.util.js
// ------------------------------------------------------
// Standardized success response helper for WorkOrderHub.
// All successful responses MUST use this format:
// {
//   requestId: "...",
//   success: true,
//   data: ...
// }
// ------------------------------------------------------

export function sendSuccess(res, requestId, data = null, statusCode = 200) {
  return res.status(statusCode).json({
    requestId,
    success: true,
    data
  });
}