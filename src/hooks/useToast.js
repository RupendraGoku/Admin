import { useToastContext } from "../providers/ToastProvider";

export function useToast() {
  const { showToast } = useToastContext();

  return {
    success: (message) =>
      showToast({ type: "success", message }),

    error: (message) =>
      showToast({ type: "error", message }),

    warning: (message) =>
      showToast({ type: "warning", message }),

    info: (message) =>
      showToast({ type: "info", message }),
  };
}
