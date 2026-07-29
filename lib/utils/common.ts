import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { ClassValue } from "clsx";
import { TIMEZONE_OFFSET_REGEX } from "@/lib/constants";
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
    return TIMEZONE_OFFSET_REGEX.test(timeZone);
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
