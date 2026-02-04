import { useEffect, useRef } from "react";

export default function Modal({
  open,
  onClose,
  title,
  children,
}) {
  const dialogRef = useRef(null);
  const lastActiveElementRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    // Save previously focused element
    lastActiveElementRef.current =
      document.activeElement;

    const dialog = dialogRef.current;

    // All focusable elements inside modal
    const focusableElements = dialog.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const first = focusableElements[0];
    const last =
      focusableElements[focusableElements.length - 1];

    // Move focus into modal
    first?.focus();

    const handleKeyDown = (e) => {
      // ESC closes modal
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      // Trap TAB focus
      if (e.key === "Tab") {
        if (
          e.shiftKey &&
          document.activeElement === first
        ) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
      document.body.style.overflow = "";

      // Restore focus safely
      lastActiveElementRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={dialogRef}
        className="bg-white dark:bg-gray-900 rounded-lg w-full max-w-lg p-6 shadow-lg"
      >
        {/* Title */}
        {title && (
          <h2
            id="modal-title"
            className="text-lg font-semibold mb-4"
          >
            {title}
          </h2>
        )}

        {/* Content */}
        <div>{children}</div>

        {/* Footer */}
        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="border px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
