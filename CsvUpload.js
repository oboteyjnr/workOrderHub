// components/CsvUpload.js
// CSV file selector + upload button.
// Parent page handles the actual API call.

import { useState } from "react";

export default function CsvUpload({ onUpload, loading = false }) {
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) onUpload(file);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow p-6 rounded space-y-4 max-w-xl"
    >
      <div>
        <label className="block font-medium">Select CSV File</label>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="border p-2 rounded w-full"
          required
        />
      </div>

      <button
        type="submit"
        disabled={!file || loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? "Uploading..." : "Upload CSV"}
      </button>
    </form>
  );
}
