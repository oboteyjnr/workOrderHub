// pages/help.js
// Help Page for WorkOrderHub
// Provides:
//   - System overview
//   - Workflow lifecycle rules
//   - CSV upload instructions
//   - CSV template example
//   - Error handling explanation
//   - TPS alignment summary

import Layout from "../components/Layout";

export default function HelpPage() {
  const faqs = [
    { question: "How do I create a work order?", answer: "Navigate to Work Orders and click \"New Order\"" },
    { question: "How do I update a work order status?", answer: "Click on the work order and edit the status field" },
    { question: "Can I delete work orders?", answer: "Contact support for deletion requests" },
  ];

  return (
    <Layout title="Help & Documentation">
      <h2 className="text-xl font-semibold mb-4">Help & Documentation</h2>

      {/* System Overview */}
      <section className="mb-8 bg-white shadow p-6 rounded">
        <h3 className="text-lg font-semibold mb-2">What is WorkOrderHub?</h3>
        <p className="text-gray-700">
          WorkOrderHub is a Lean, TPS‑aligned digital work order management
          system designed to standardize operational requests across Facilities,
          IT, Security, and HR. It enforces validation, workflow discipline,
          traceability, and quality at the source.
        </p>
      </section>

      {/* Workflow Lifecycle */}
      <section className="mb-8 bg-white shadow p-6 rounded">
        <h3 className="text-lg font-semibold mb-2">Work Order Lifecycle</h3>
        <p className="text-gray-700 mb-4">
          Work orders follow a controlled lifecycle. Only valid transitions are
          allowed:
        </p>

        <ul className="list-disc ml-6 space-y-1 text-gray-700">
          <li>
            <strong>NEW → IN_PROGRESS</strong>
          </li>
          <li>
            <strong>IN_PROGRESS → BLOCKED</strong>
          </li>
          <li>
            <strong>IN_PROGRESS → DONE</strong>
          </li>
          <li>
            <strong>BLOCKED → IN_PROGRESS</strong>
          </li>
          <li>
            <strong>DONE → (No transitions allowed)</strong>
          </li>
        </ul>

        <p className="text-gray-600 mt-3">
          Invalid transitions are rejected by the backend to maintain workflow
          discipline.
        </p>
      </section>

      {/* CSV Upload Instructions */}
      <section className="mb-8 bg-white shadow p-6 rounded">
        <h3 className="text-lg font-semibold mb-2">Bulk Upload (CSV)</h3>
        <p className="text-gray-700 mb-4">
          You can bulk upload multiple work orders at once using a CSV file.
        </p>

        <h4 className="font-semibold mb-2">Required Columns:</h4>
        <ul className="list-disc ml-6 space-y-1 text-gray-700 mb-4">
          <li>
            <strong>title</strong> - Work order title (min 5 characters)
          </li>
          <li>
            <strong>description</strong> - Work order description (min 10
            characters)
          </li>
          <li>
            <strong>department</strong> - One of: FACILITIES, IT, SECURITY, HR
          </li>
          <li>
            <strong>priority</strong> - One of: LOW, MEDIUM, HIGH
          </li>
          <li>
            <strong>requesterName</strong> - Requester name (min 3 characters)
          </li>
          <li>
            <strong>assignee</strong> (optional) - Assignee name
          </li>
        </ul>

        <h4 className="font-semibold mb-2">CSV Template:</h4>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
          {`title,description,department,priority,requesterName,assignee
Fix broken AC,HVAC system malfunction in floor 3,FACILITIES,HIGH,John Smith,Jane Doe
Network outage,Internet connectivity down in east wing,IT,HIGH,Alice Johnson,Bob Wilson
Door lock issue,Main entrance magnetic lock not working,SECURITY,MEDIUM,Carol Davis,
Password reset,Employee unable to login,IT,LOW,David Miller,`}
        </pre>

        <p className="text-gray-600 mt-3">
          Invalid rows will be rejected with detailed error messages. Accepted
          rows will be inserted immediately.
        </p>
      </section>

      {/* Error Codes */}
      <section className="mb-8 bg-white shadow p-6 rounded">
        <h3 className="text-lg font-semibold mb-2">Error Codes</h3>
        <p className="text-gray-700 mb-4">
          The system returns standardized error codes to help with
          troubleshooting:
        </p>

        <ul className="space-y-2 text-gray-700">
          <li>
            <strong>VALIDATION_ERROR (400)</strong> - Invalid input data
          </li>
          <li>
            <strong>UNAUTHORIZED (401)</strong> - Missing or invalid API key
          </li>
          <li>
            <strong>NOT_FOUND (404)</strong> - Resource not found
          </li>
          <li>
            <strong>CONFLICT (409)</strong> - Invalid workflow transition
          </li>
          <li>
            <strong>UNSUPPORTED_MEDIA_TYPE (415)</strong> - Invalid file type
            (non-CSV upload)
          </li>
          <li>
            <strong>INTERNAL_ERROR (500)</strong> - Server error
          </li>
        </ul>

        <p className="text-gray-600 mt-3">
          Each error includes a requestId for support troubleshooting.
        </p>
      </section>

      {/* Contact */}
      <section className="bg-white shadow p-6 rounded">
        <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
        <p className="text-gray-700">
          For additional support, please contact the WorkOrderHub support team
          or refer to the project README documentation.
        </p>
      </section>

      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow mb-4">
            <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
            <p className="text-gray-600">{faq.answer}</p>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-6 rounded-lg">
        <h2 className="text-lg font-semibold mb-2">Need More Help?</h2>
        <p className="text-gray-700">Contact support@workorderhub.com</p>
      </div>
    </Layout>
  );
}
