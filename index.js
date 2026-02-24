import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to WorkOrderHub
        </h1>
        <p className="text-xl text-gray-600">
          Manage your work orders efficiently and effectively
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Link href="/dashboard">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">📊 Dashboard</h3>
            <p className="text-gray-600">View real-time statistics and overview</p>
          </div>
        </Link>

        <Link href="/workorders">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">📋 Work Orders</h3>
            <p className="text-gray-600">Create and manage work orders</p>
          </div>
        </Link>

        <Link href="/help">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">❓ Help</h3>
            <p className="text-gray-600">Get support and documentation</p>
          </div>
        </Link>
      </div>
    </div>
  );
}