import type { Route } from "next";

export const PATHS = {
  HOME: "/",
  COUNTRY_DETAILS: "/master-management/country",
} satisfies Record<string, Route>;
