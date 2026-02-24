// components/ErrorBanner.js
// Displays backend error messages in a user-safe format.
// Includes:
//   - Error message
//   - requestId for troubleshooting

export default function ErrorBanner({ message, requestId }) {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded mb-4">
      <p className="font-semibold">Error: {message}</p>
      <p className="text-sm mt-1">Request ID: {requestId}</p>
    </div>
  );
}
