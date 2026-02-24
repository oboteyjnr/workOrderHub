import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/">
            WorkOrderHub
          </Link>
          <div className="flex gap-6">
            <Link href="/">
              Home
            </Link>
            <Link href="/dashboard">
              Dashboard
            </Link>
            <Link href="/workorders">
              Work Orders
            </Link>
            <Link href="/help">
              Help
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}