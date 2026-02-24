// components/InlineError.js
// Small inline error message used in forms.
// Example: "Title is required"

export default function InlineError({ message }) {
  return <p className="text-sm text-red-600 mt-1">{message}</p>;
}
