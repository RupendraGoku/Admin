import Modal from "./Modal";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Confirm action",
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  danger = false,
}) {
  if (!open) return null;

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-gray-600 mb-4">
        {description}
      </p>

      <div className="flex justify-end gap-3">
        <button
          className="border px-3 py-1 rounded"
          onClick={onClose}
        >
          {cancelText}
        </button>

        <button
          className={`px-3 py-1 rounded text-white ${
            danger ? "bg-red-600" : "bg-blue-600"
          }`}
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmText}
        </button>
      </div>
    </Modal>
  );
}
