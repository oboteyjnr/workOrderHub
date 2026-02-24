// components/Layout.js
// Global layout wrapper used by all pages.
// Includes:
//   - Sidebar (left navigation)
//   - Topbar (page title + system status)
//   - Main content area

import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ title, children }) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left navigation */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex flex-col flex-1">
        {/* Top header bar */}
        <Topbar title={title} />

        {/* Page content */}
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
