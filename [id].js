// pages/workorders/[id].js
// Work Order Detail Page
// Features:
//   - Fetch a single work order by ID
//   - Display all fields
//   - Edit work order using WorkOrderForm
//   - Perform workflow transitions using StatusTransition
//   - Delete work order
//   - Full error handling with requestId

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import ErrorBanner from "../../components/ErrorBanner";
import WorkOrderForm from "../../components/WorkOrderForm";
import StatusTransition from "../../components/StatusTransition";
import { api } from "../../services/api";

export default function WorkOrderDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  // Work order data
  const [workorder, setWorkorder] = useState(null);

  // Error handling
  const [error, setError] = useState(null);
  const [requestId, setRequestId] = useState("");

  // Loading state
  const [loading, setLoading] = useState(true);

  // Edit mode toggle
  const [editing, setEditing] = useState(false);

  // Fetch work order on load
  useEffect(() => {
    if (!id) return;

    async function load() {
      const res = await api.get(`/api/workorders/${id}`);

      if (!res.success) {
        setError(res.error.message);
        setRequestId(res.requestId);
        setLoading(false);
        return;
      }

      setWorkorder(res.data);
      setLoading(false);
    }

    load();
  }, [id]);

  // Handle edit submit
  const handleEditSubmit = async (values) => {
    if (!id) return;

    const res = await api.put(`/api/workorders/${id}`, values);

    if (!res.success) {
      setError(res.error.message);
      setRequestId(res.requestId);
      return;
    }

    setWorkorder(res.data);
    setEditing(false);
  };

  // Handle status transition
  const handleTransition = async (next) => {
    if (!id) return;

    const res = await api.patch(`/api/workorders/${id}/status`, { status: next });

    if (!res.success) {
      setError(res.error.message);
      setRequestId(res.requestId);
      return;
    }

    setWorkorder(res.data);
  };

  // Handle delete
  const handleDelete = async () => {
    if (!id) return;

    if (!confirm("Are you sure you want to delete this work order?")) {
      return;
    }

    const res = await api.delete(`/api/workorders/${id}`);

    if (!res.success) {
      setError(res.error.message);
      setRequestId(res.requestId);
      return;
    }

    router.push("/workorders");
  };

  return (
    <Layout title="Work Order Details">
      <h2 className="text-xl font-semibold mb-4">Work Order Details</h2>

      {/* Error Banner */}
      {error && <ErrorBanner message={error} requestId={requestId} />}

      {/* Loading */}
      {loading && <p>Loading work order...</p>}

      {/* No data */}
      {!loading && !workorder && !error && (
        <p className="text-gray-500">Work order not found.</p>
      )}

      {/* Main content */}
      {!loading && workorder && (
        <div className="space-y-6">
          {/* Edit Mode */}
          {editing ? (
            <WorkOrderForm
              initialValues={workorder}
              onSubmit={handleEditSubmit}
            />
          ) : (
            <div className="bg-white shadow p-6 rounded space-y-2">
              <p>
                <strong>Title:</strong> {workorder.title}
              </p>
              <p>
                <strong>Description:</strong> {workorder.description}
              </p>
              <p>
                <strong>Department:</strong> {workorder.department}
              </p>
              <p>
                <strong>Priority:</strong> {workorder.priority}
              </p>
              <p>
                <strong>Status:</strong> {workorder.status}
              </p>
              <p>
                <strong>Requester:</strong> {workorder.requesterName}
              </p>
              <p>
                <strong>Assignee:</strong> {workorder.assignee || "—"}
              </p>
              <p>
                <strong>Created:</strong> {new Date(workorder.createdAt).toLocaleString()}
              </p>
              <p>
                <strong>Updated:</strong> {new Date(workorder.updatedAt).toLocaleString()}
              </p>

              {/* Edit Button */}
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-4"
              >
                Edit Work Order
              </button>
            </div>
          )}

          {/* Status Transition */}
          <div className="bg-white shadow p-6 rounded">
            <h3 className="text-lg font-semibold mb-2">Status Transition</h3>
            <StatusTransition
              current={workorder.status}
              onTransition={handleTransition}
            />
          </div>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Delete Work Order
          </button>
        </div>
      )}
    </Layout>
  );
}
