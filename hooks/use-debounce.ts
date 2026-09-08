import { useEffect, useState } from "react";

type UseDebounce<T extends string> = {
  value: T;
  delay?: number;
  callback?: (value: T) => void;
};

export function useDebounce<T extends string>({
  value,
  delay = 300,
  callback,
}: UseDebounce<T>): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(() => value);
      callback?.(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay, callback]);

  return debouncedValue;
}
