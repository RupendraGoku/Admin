import { useEffect, useRef } from "react";

export default function ConfirmModal({
  open,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  danger = false,
}) {
  const modalRef = useRef(null);
  const confirmBtnRef = useRef(null);

  /* -----------------------------
     Focus trap + ESC support
  ------------------------------

*/
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement;
    confirmBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
      }

      if (e.key === "Tab") {
        const focusable =
          modalRef.current.querySelectorAll(
            "button"
          );

        const first = focusable[0];
        const last =
          focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
      previouslyFocused?.focus();
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div
        ref={modalRef}
        className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-sm"
      >
        <h2
          id="confirm-title"
          className="text-lg font-semibold mb-2"
        >
          {title}
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          {description}
        </p>

        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-3 py-1 rounded border"
          >
            {cancelText}
          </button>

          <button
            ref={confirmBtnRef}
            onClick={onConfirm}
            className={`px-3 py-1 rounded text-white ${
              danger
                ? "bg-red-600"
                : "bg-blue-600"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
