import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { SIDEBAR_ACCORDION_VALUES } from "@/lib/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSidebarAccordionValue(
  pathname?: string,
): SIDEBAR_ACCORDION_VALUES {
  if (pathname === SIDEBAR_ACCORDION_VALUES.HOME) {
    return SIDEBAR_ACCORDION_VALUES.HOME;
  }
  const startingPath = pathname?.split("/")[1];

  const value = Object.values(SIDEBAR_ACCORDION_VALUES).find((av) => {
    return av === startingPath;
  });

  if (value) {
    return value;
  }

  return SIDEBAR_ACCORDION_VALUES.HOME;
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
