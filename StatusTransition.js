// components/StatusTransition.js
// Buttons for performing workflow transitions.
// Allowed transitions are enforced by backend,
// but frontend shows only valid next states.

export default function StatusTransition({ current, onTransition }) {
  // Allowed transitions (mirrors backend rules)
  const transitions = {
    NEW: ["IN_PROGRESS"],
    IN_PROGRESS: ["BLOCKED", "DONE"],
    BLOCKED: ["IN_PROGRESS"],
    DONE: []
  };

  const nextStates = transitions[current] || [];

  return (
    <div className="space-x-2 mt-4">
      {nextStates.length === 0 && (
        <p className="text-gray-500 text-sm">No further transitions allowed.</p>
      )}

      {nextStates.map((state) => (
        <button
          key={state}
          onClick={() => onTransition(state)}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
        >
          Move to {state.replace("_", " ")}
        </button>
      ))}
    </div>
  );
}
