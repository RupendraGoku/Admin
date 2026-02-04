import { useEffect, useState } from "react";

/**
 * Generic debounce hook
 * @param value any
 * @param delay number (ms)
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] =
    useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
