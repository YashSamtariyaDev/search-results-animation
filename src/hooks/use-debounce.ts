import { useEffect, useState } from "react";

export function useDebounce<T>(
  value: T,
  delay: number
): { debouncedValue: T; clear: () => void } {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  const clear = () => {
    setDebouncedValue(value);
  };

  return { debouncedValue, clear };
}

export default useDebounce;
