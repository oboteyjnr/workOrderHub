// components/UploadResult.js
// Displays results of CSV bulk upload:
//   - total rows
//   - accepted count
//   - rejected count
//   - row-level errors

export default function UploadResult({
  total,
  accepted,
  rejected,
  errors,
  requestId
}) {
  return (
    <div className="bg-white shadow p-6 rounded mt-6">
      <h2 className="text-lg font-semibold mb-4">Upload Summary</h2>

      <p>Total Rows: {total}</p>
      <p>Accepted: {accepted}</p>
      <p>Rejected: {rejected}</p>

      <p className="mt-2 text-sm text-gray-500">Request ID: {requestId}</p>

      {errors && errors.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold mb-2">Row Errors</h3>

          <ul className="list-disc ml-6 space-y-1">
            {errors.map((err, idx) => (
              <li key={idx}>
                Row {err.row}: {err.message}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
