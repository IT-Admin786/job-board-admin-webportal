import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { ClassValue } from "clsx";
import { PathLabelKey, PathTree } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPathTreeEntries(tree: PathTree) {
  return Object.entries(tree) as [PathLabelKey, PathTree][];
}

export const isValidTimeZone = (timeZone: string): boolean => {
  try {
    Intl.DateTimeFormat(undefined, { timeZone });
    return true;
  } catch {
    // Also allow raw ISO offsets like +05:30, -08:00, or UTC/GMT prefixes
    return /^(?:(?:UTC|GMT)?[+-]\d{2}:?\d{2}|UTC|GMT)$/i.test(timeZone);
  }
};
export function isDev() {
  return process.env.NODE_ENV === "development";
}
export const debugLog = {
  info: (...args: unknown[]) => isDev() && console.log(...args),
  warn: (...args: unknown[]) => isDev() && console.warn(...args),
  error: (...args: unknown[]) => isDev() && console.error(...args),
};
