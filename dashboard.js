// pages/dashboard.js
// Dashboard page for WorkOrderHub.
// Provides visual management by showing:
//   - Total work orders
//   - Count by status
//   - Count by department

import { useState, useEffect } from "react";
import { getWorkOrders } from "../services/workOrderService";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    pending: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const result = await getWorkOrders();
      if (result.success) {
        const orders = result.data;

        // Calculate statistics
        const completed = orders.filter((o) => o.status === "Completed").length;
        const inProgress = orders.filter((o) => o.status === "In Progress").length;
        const pending = orders.filter((o) => o.status === "Pending").length;

        setStats({
          total: orders.length,
          completed,
          inProgress,
          pending,
        });

        // Get recent orders (last 5)
        setRecentOrders(orders.slice(-5).reverse());
      }
    };

    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm">Total Orders</p>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-600">
          <p className="text-gray-600 text-sm">Completed</p>
          <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-600">
          <p className="text-gray-600 text-sm">In Progress</p>
          <p className="text-3xl font-bold text-yellow-600">{stats.inProgress}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-600">
          <p className="text-gray-600 text-sm">Pending</p>
          <p className="text-3xl font-bold text-red-600">{stats.pending}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        {recentOrders.length > 0 ? (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-semibold">{order.title}</p>
                  <p className="text-sm text-gray-600">ID: {order.id}</p>
                </div>
                <span className={`px-3 py-1 rounded text-sm ${
                  order.status === "Completed" ? "bg-green-100 text-green-800" :
                  order.status === "In Progress" ? "bg-blue-100 text-blue-800" :
                  "bg-yellow-100 text-yellow-800"
                }`}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No recent activities</p>
        )}
      </div>
    </div>
  );
}
