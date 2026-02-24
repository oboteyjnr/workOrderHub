// components/WorkOrdersTable.js
// Table component for displaying a list of work orders.
// Used on the Work Orders List page.

import Link from "next/link";

export default function WorkOrdersTable({ workorders }) {
  return (
    <div className="bg-white shadow rounded overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Department</th>
            <th className="p-3 text-left">Priority</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Assignee</th>
            <th className="p-3 text-left">Created</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {workorders.map((wo) => (
            <tr key={wo.id} className="border-b hover:bg-gray-50">
              <td className="p-3">{wo.title}</td>
              <td className="p-3">{wo.department}</td>
              <td className="p-3">{wo.priority}</td>
              <td className="p-3">{wo.status}</td>
              <td className="p-3">{wo.assignee || "—"}</td>
              <td className="p-3">{new Date(wo.createdAt).toLocaleDateString()}</td>

              <td className="p-3">
                {/* Link to detail page */}
                <Link
                  href={`/workorders/${wo.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}

          {workorders.length === 0 && (
            <tr>
              <td colSpan={7} className="p-4 text-center text-gray-500">
                No work orders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
