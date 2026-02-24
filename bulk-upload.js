// pages/workorders/bulk-upload.js
// Bulk Upload Page
// Features:
//   - CSV file selection using CsvUpload component
//   - Upload to backend (POST /api/workorders/data-transfer)
//   - Display upload summary using UploadResult
//   - Full error handling with requestId

import { useState } from "react";
import Layout from "../../components/Layout";
import ErrorBanner from "../../components/ErrorBanner";
import CsvUpload from "../../components/CsvUpload";
import UploadResult from "../../components/UploadResult";

export default function BulkUploadPage() {
  // Upload result data
  const [result, setResult] = useState(null);

  // Error handling
  const [error, setError] = useState(null);
  const [requestId, setRequestId] = useState("");

  // Loading state
  const [loading, setLoading] = useState(false);

  // Handle CSV upload
  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);
    setResult(null);

    // Prepare multipart/form-data
    const formData = new FormData();
    formData.append("file", file);

    // Perform upload
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/api/workorders/data-transfer`,
      {
        method: "POST",
        headers: {
          "x-api-key": process.env.NEXT_PUBLIC_API_KEY
        },
        body: formData
      }
    );

    const json = await res.json();

    // Backend error
    if (!json.success) {
      setError(json.error.message);
      setRequestId(json.requestId);
      setLoading(false);
      return;
    }

    // Success
    setResult(json.data);
    setRequestId(json.requestId);
    setLoading(false);
  };

  return (
    <Layout title="Bulk Upload">
      <h2 className="text-xl font-semibold mb-4">Bulk Upload Work Orders</h2>

      {/* Error Banner */}
      {error && <ErrorBanner message={error} requestId={requestId} />}

      {/* CSV Upload Form */}
      <CsvUpload onUpload={handleUpload} loading={loading} />

      {/* Upload Results */}
      {result && (
        <UploadResult
          total={result.total}
          accepted={result.accepted}
          rejected={result.rejected}
          errors={result.errors}
          requestId={requestId}
        />
      )}
    </Layout>
  );
}
