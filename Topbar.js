// components/Topbar.js
// Top header bar displayed above each page.
// Shows:
//   - Page title
//   - Placeholder for system status (future enhancement)

export default function Topbar({ title }) {
  return (
    <header className="bg-white shadow px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold">{title}</h1>

      {/* Placeholder for future system status indicator */}
      <div className="text-sm text-gray-500">System Ready</div>
    </header>
  );
}
