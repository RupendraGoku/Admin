const styles = {
  success: "bg-green-600 text-white",
  error: "bg-red-600 text-white",
  warning: "bg-yellow-500 text-black",
  info: "bg-gray-800 text-white",
};

export default function Toast({ type, message }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`px-4 py-3 rounded shadow-lg text-sm
        animate-in fade-in slide-in-from-top-2
        ${styles[type]}`}
    >
      {message}
    </div>
  );
}
