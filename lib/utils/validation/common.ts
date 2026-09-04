import { ALLOWED_KEYS } from "@/lib/constants/validations";

export const preventKeys = (
  e: React.KeyboardEvent<HTMLElement>,
  keys: string[],
) => {
  if (keys.includes(e.key)) {
    e.preventDefault();
  }
};

export const lengthLimitingFilter = (
  value: string,
  setValue: (value: string) => void,
  length: number,
) => {
  if (value.length > length) {
    setValue(value.slice(0, length));
  } else {
    setValue(value);
  }
};

export function isIgnoredKey(e: React.KeyboardEvent<HTMLInputElement>) {
  return e.ctrlKey || e.metaKey || e.altKey || ALLOWED_KEYS.has(e.key);
}
