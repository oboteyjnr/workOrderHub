// components/Sidebar.js
// Sidebar navigation for the WorkOrderHub frontend.
// Provides quick access to all major pages.
// Shows active link highlighting based on current route.

import Link from "next/link";
import { useRouter } from "next/router";

export default function Sidebar() {
  const router = useRouter();

  // Helper to highlight active link
  const isActive = (path) =>
    router.pathname === path ? "bg-blue-600 text-white" : "text-gray-800";

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col">
      <div className="p-6 font-bold text-xl border-b">WorkOrderHub</div>

      <nav className="flex-1 p-4 space-y-2">
        <Link
          href="/dashboard"
          className={`block p-2 rounded ${isActive("/dashboard")}`}
        >
          Dashboard
        </Link>

        <Link
          href="/workorders"
          className={`block p-2 rounded ${isActive("/workorders")}`}
        >
          Work Orders
        </Link>

        <Link
          href="/workorders/bulk-upload"
          className={`block p-2 rounded ${isActive("/workorders/bulk-upload")}`}
        >
          Bulk Upload
        </Link>

        <Link
          href="/help"
          className={`block p-2 rounded ${isActive("/help")}`}
        >
          Help
        </Link>
      </nav>
    </aside>
  );
}
