// components/FilterBar.js
// Filter bar for the Work Orders List page.
// Allows filtering by:
//   - department
//   - status
//   - priority
//   - keyword search

export default function FilterBar({ filters, onChange }) {
  // Helper to update a single filter field
  const update = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="bg-white shadow p-4 rounded mb-4 flex gap-4 items-end flex-wrap">
      {/* Department */}
      <div>
        <label className="block text-sm font-medium">Department</label>
        <select
          className="border p-2 rounded w-40"
          value={filters.department || ""}
          onChange={(e) => update("department", e.target.value || undefined)}
          aria-label="Filter by department"
        >
          <option value="">All</option>
          <option value="FACILITIES">Facilities</option>
          <option value="IT">IT</option>
          <option value="SECURITY">Security</option>
          <option value="HR">HR</option>
        </select>
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium">Status</label>
        <select
          className="border p-2 rounded w-40"
          value={filters.status || ""}
          onChange={(e) => update("status", e.target.value || undefined)}
          aria-label="Filter by status"
        >
          <option value="">All</option>
          <option value="NEW">New</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="BLOCKED">Blocked</option>
          <option value="DONE">Done</option>
        </select>
      </div>

      {/* Priority */}
      <div>
        <label className="block text-sm font-medium">Priority</label>
        <select
          className="border p-2 rounded w-40"
          value={filters.priority || ""}
          onChange={(e) => update("priority", e.target.value || undefined)}
          aria-label="Filter by priority"
        >
          <option value="">All</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      {/* Keyword */}
      <div>
        <label className="block text-sm font-medium">Keyword</label>
        <input
          type="text"
          className="border p-2 rounded w-60"
          placeholder="Search title or description"
          value={filters.keyword || ""}
          onChange={(e) => update("keyword", e.target.value)}
        />
      </div>
    </div>
  );
}
