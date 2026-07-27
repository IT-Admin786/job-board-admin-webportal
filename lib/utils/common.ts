import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { SIDEBAR_ACCORDION_VALUES } from "@/lib/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSidebarAccordionValue(
  pathname?: string,
): SIDEBAR_ACCORDION_VALUES {
  if (pathname?.startsWith("/master-management")) {
    return SIDEBAR_ACCORDION_VALUES.MASTER_MANAGEMENT;
  }
  return SIDEBAR_ACCORDION_VALUES.HOME;
}
