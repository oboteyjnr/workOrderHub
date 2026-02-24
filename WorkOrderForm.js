// components/WorkOrderForm.js
// Reusable form for creating or editing a work order.
// Parent page provides:
//   - initialValues
//   - onSubmit handler
//   - loading state
// Features:
//   - Frontend validation (title, description, required fields)
//   - Backend validation (still enforced server-side)
//   - Dropdown selectors for department, priority
//   - Form state management

import { useState } from "react";
import InlineError from "./InlineError";

export default function WorkOrderForm({
  initialValues = {},
  onSubmit,
  loading = false
}) {
  // Local form state
  const [values, setValues] = useState({
    title: initialValues.title || "",
    description: initialValues.description || "",
    department: initialValues.department || "",
    priority: initialValues.priority || "",
    requesterName: initialValues.requesterName || "",
    assignee: initialValues.assignee || ""
  });

  // Inline validation errors
  const [errors, setErrors] = useState({});

  // Update a single field
  const update = (field, value) => {
    setValues({ ...values, [field]: value });
  };

  // Basic frontend validation (backend still re-validates)
  const validate = () => {
    const errs = {};

    if (!values.title || values.title.trim().length < 5)
      errs.title = "Title must be at least 5 characters";

    if (!values.description || values.description.trim().length < 10)
      errs.description = "Description must be at least 10 characters";

    if (!values.department) errs.department = "Department is required";
    if (!values.priority) errs.priority = "Priority is required";

    if (!values.requesterName || values.requesterName.trim().length < 3)
      errs.requesterName = "Requester name must be at least 3 characters";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow p-6 rounded space-y-4 max-w-2xl"
    >
      {/* Title */}
      <div>
        <label className="block font-medium">Title *</label>
        <input
          className="border p-2 rounded w-full"
          type="text"
          placeholder="Work Order Title"
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
        />
        {errors.title && <InlineError message={errors.title} />}
      </div>

      {/* Description */}
      <div>
        <label className="block font-medium">Description *</label>
        <textarea
          className="border p-2 rounded w-full"
          placeholder="Detailed description of the work order"
          rows={4}
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
        />
        {errors.description && <InlineError message={errors.description} />}
      </div>

      {/* Department */}
      <div>
        <label className="block font-medium">Department *</label>
        <select
          className="border p-2 rounded w-full"
          value={values.department}
          onChange={(e) => update("department", e.target.value)}
          aria-label="Select department"
        >
          <option value="">Select Department</option>
          <option value="FACILITIES">Facilities</option>
          <option value="IT">IT</option>
          <option value="SECURITY">Security</option>
          <option value="HR">HR</option>
        </select>
        {errors.department && <InlineError message={errors.department} />}
      </div>

      {/* Priority */}
      <div>
        <label className="block font-medium">Priority *</label>
        <select
          className="border p-2 rounded w-full"
          value={values.priority}
          onChange={(e) => update("priority", e.target.value)}
          aria-label="Select priority"
        >
          <option value="">Select Priority</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        {errors.priority && <InlineError message={errors.priority} />}
      </div>

      {/* Requester Name */}
      <div>
        <label className="block font-medium">Requester Name *</label>
        <input
          className="border p-2 rounded w-full"
          type="text"
          placeholder="Name of person requesting this work order"
          value={values.requesterName}
          onChange={(e) => update("requesterName", e.target.value)}
        />
        {errors.requesterName && <InlineError message={errors.requesterName} />}
      </div>

      {/* Assignee (Optional) */}
      <div>
        <label className="block font-medium">Assignee (Optional)</label>
        <input
          className="border p-2 rounded w-full"
          type="text"
          placeholder="Name of person assigned to this work order"
          value={values.assignee}
          onChange={(e) => update("assignee", e.target.value)}
        />
      </div>

      {/* Submit Button */}
      <div className="flex gap-2 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Saving..." : "Save Work Order"}
        </button>
      </div>
    </form>
  );
}
